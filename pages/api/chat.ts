import type { NextApiRequest, NextApiResponse } from "next";
import { systemPrompt } from "@/lib/assistantPrompt";

const MODEL = "gemini-2.5-flash";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`;

const MAX_MESSAGES = 12; // conversation turns sent to the model
const MAX_CHARS = 1000; // per message
const TIMEOUT_MS = 30_000;

// Best-effort in-memory rate limit: 20 questions per IP per 10 minutes (per server instance).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_MESSAGES) return null;
  const out: ChatMessage[] = [];
  for (const m of value) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim();
    if (!text || text.length > (role === "user" ? MAX_CHARS : MAX_CHARS * 4)) return null;
    out.push({ role, content: text });
  }
  return out[out.length - 1].role === "user" ? out : null;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("chat: GEMINI_API_KEY is not set");
    return res.status(503).json({ message: "Assistant unavailable" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const messages = parseMessages(body.messages);
  if (!messages) return res.status(400).json({ message: "Invalid messages" });
  const locale = body.locale === "en" ? "en" : "fr";

  const ip = String(req.headers["x-forwarded-for"] ?? req.socket.remoteAddress ?? "unknown").split(",")[0].trim();
  if (isRateLimited(ip)) return res.status(429).json({ message: "Too many requests" });

  // Stop paying for tokens if the visitor closes the chat mid-answer, or after TIMEOUT_MS.
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
  res.on("close", () => {
    clearTimeout(timer);
    abort.abort();
  });

  let upstream: Response;
  try {
    upstream = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt(locale) }] },
        contents: messages.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 700,
          thinkingConfig: { thinkingBudget: 0 }, // short factual answers: skip thinking for speed
        },
      }),
      signal: abort.signal,
    });
  } catch (err) {
    if (!abort.signal.aborted) console.error("chat: request to Gemini failed", err);
    return res.headersSent ? res.end() : res.status(502).json({ message: "Assistant unavailable" });
  }

  if (!upstream.ok || !upstream.body) {
    console.error("chat: Gemini error", upstream.status, await upstream.text().catch(() => ""));
    const status = upstream.status === 429 ? 429 : 502;
    return res.status(status).json({ message: "Assistant unavailable" });
  }

  // Forward only the answer text, as a plain-text stream.
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Accel-Buffering": "no",
  });

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
      let sep: number;
      while ((sep = buffer.indexOf("\n\n")) !== -1) {
        const event = buffer.slice(0, sep);
        buffer = buffer.slice(sep + 2);
        for (const line of event.split("\n")) {
          if (!line.startsWith("data:")) continue;
          try {
            const chunk = JSON.parse(line.slice(5));
            const parts = chunk?.candidates?.[0]?.content?.parts ?? [];
            const text = parts.map((p: { text?: string; thought?: boolean }) => (p.thought ? "" : p.text ?? "")).join("");
            if (text) res.write(text);
          } catch {
            // ignore a malformed event
          }
        }
      }
    }
  } catch (err) {
    if (!abort.signal.aborted) console.error("chat: stream interrupted", err);
  } finally {
    res.end();
  }
}

import React, { useEffect, useRef, useState } from "react";
import { HiSparkles, HiXMark, HiPaperAirplane, HiArrowPath } from "react-icons/hi2";
import { useLanguage } from "@/context/LanguageContext";

type Message = { role: "user" | "assistant"; content: string };

const HISTORY_SENT = 10; // most recent messages sent with each question
const MAX_CHARS = 1000;

// Turn URLs and email addresses in an answer into links (no HTML injection: plain React nodes).
const LINK_RE = /(https?:\/\/[^\s)]+[^\s).,;!?]|[\w.+-]+@[\w-]+\.[\w.]+[a-z])/gi;
function Linkified({ text }: { text: string }) {
  return (
    <>
      {text.split(LINK_RE).map((part, i) => {
        if (i % 2 === 0) return <React.Fragment key={i}>{part}</React.Fragment>;
        const href = part.includes("@") && !part.startsWith("http") ? `mailto:${part}` : part;
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="underline break-all" style={{ color: "var(--accent-green)" }}>
            {part}
          </a>
        );
      })}
    </>
  );
}

const ChatAssistant = () => {
  const { t, locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const suggestions = t("assistant.suggestions");

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Keep the newest text in view while an answer streams in.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, error]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(question: string) {
    const text = question.trim().slice(0, MAX_CHARS);
    if (!text || busy) return;

    const history: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setError(null);
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;
    let answer = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-HISTORY_SENT), locale }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        throw new Error(res.status === 429 ? "rate" : "fail");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        const current = answer;
        setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", content: current }]);
      }
      if (!answer.trim()) throw new Error("fail");
    } catch (err) {
      if (controller.signal.aborted) return;
      // Drop the empty answer bubble, keep the question so the visitor can retry.
      if (!answer.trim()) setMessages((prev) => prev.slice(0, -1));
      setError(t(err instanceof Error && err.message === "rate" ? "assistant.rateLimited" : "assistant.error") as string);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setBusy(false);
      }
    }
  }

  function reset() {
    abortRef.current?.abort();
    abortRef.current = null;
    setBusy(false);
    setMessages([]);
    setError(null);
    inputRef.current?.focus();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="chat-assistant"
        aria-label={open ? (t("assistant.close") as string) : (t("assistant.open") as string)}
        title={t("assistant.open") as string}
        className="fixed bottom-6 right-6 z-[1000000] w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, var(--accent-green), var(--accent-green-dark))",
          color: "#000",
          boxShadow: "0 4px 20px rgba(85, 230, 165, 0.45)",
        }}
      >
        {open ? <HiXMark className="w-7 h-7" /> : <HiSparkles className="w-7 h-7" />}
      </button>

      {open && (
        <section
          id="chat-assistant"
          role="dialog"
          aria-label={t("assistant.title") as string}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="fixed z-[1000000] bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[380px] h-[min(560px,calc(100dvh-8rem))] flex flex-col rounded-2xl overflow-hidden shadow-2xl"
          style={{ background: "var(--bg-card)", border: "1px solid var(--glass-border)", color: "var(--text-primary)" }}
        >
          {/* Header */}
          <header className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: "1px solid var(--glass-border)" }}>
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "var(--accent-green)", color: "#000" }}
            >
              <HiSparkles className="w-5 h-5" />
            </span>
            <div className="min-w-0 flex-grow">
              <h2 className="text-[15px] font-bold font-heading leading-tight">{t("assistant.title")}</h2>
              <p className="text-[12px] truncate" style={{ color: "var(--text-muted)" }}>
                {t("assistant.subtitle")}
              </p>
            </div>
            {messages.length > 0 && (
              <button type="button" onClick={reset} aria-label={t("assistant.reset") as string} title={t("assistant.reset") as string} className="p-2 rounded-lg hover:opacity-70">
                <HiArrowPath className="w-5 h-5" />
              </button>
            )}
            <button type="button" onClick={() => setOpen(false)} aria-label={t("assistant.close") as string} className="p-2 rounded-lg hover:opacity-70">
              <HiXMark className="w-5 h-5" />
            </button>
          </header>

          {/* Conversation */}
          <div ref={logRef} aria-live="polite" className="flex-grow overflow-y-auto px-4 py-4 space-y-3 text-[14px] leading-relaxed">
            <p className="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-tl-sm" style={{ background: "var(--bg-secondary)" }}>
              {t("assistant.greeting")}
            </p>

            {messages.length === 0 && Array.isArray(suggestions) && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {(suggestions as string[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="text-left text-[13px] px-3 py-1.5 rounded-full border transition-colors hover:bg-[var(--accent-green)] hover:text-black"
                    style={{ borderColor: "var(--accent-green)", color: "var(--accent-green)" }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <p key={i} className="ml-auto max-w-[85%] w-fit px-3.5 py-2.5 rounded-2xl rounded-tr-sm whitespace-pre-wrap break-words" style={{ background: "var(--accent-green)", color: "#000" }}>
                  {m.content}
                </p>
              ) : (
                <p key={i} className="max-w-[85%] w-fit px-3.5 py-2.5 rounded-2xl rounded-tl-sm whitespace-pre-wrap break-words" style={{ background: "var(--bg-secondary)" }}>
                  {m.content ? (
                    <Linkified text={m.content} />
                  ) : (
                    <span className="inline-flex gap-1 py-1" aria-label="…">
                      <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: "var(--text-muted)" }} />
                      <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:150ms]" style={{ background: "var(--text-muted)" }} />
                      <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:300ms]" style={{ background: "var(--text-muted)" }} />
                    </span>
                  )}
                </p>
              )
            )}

            {error && (
              <p role="alert" className="text-[13px] px-3.5 py-2.5 rounded-xl" style={{ color: "var(--accent-yellow)", border: "1px solid var(--accent-yellow)" }}>
                {error}
              </p>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="px-3 pt-3 pb-2"
            style={{ borderTop: "1px solid var(--glass-border)" }}
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    ask(input);
                  }
                }}
                rows={1}
                maxLength={MAX_CHARS}
                placeholder={t("assistant.placeholder") as string}
                aria-label={t("assistant.placeholder") as string}
                className="flex-grow resize-none max-h-28 px-3 py-2.5 rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-[var(--accent-green)]"
                style={{ background: "var(--bg-secondary)", color: "var(--text-primary)" }}
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label={t("assistant.send") as string}
                className="w-10 h-10 flex-shrink-0 rounded-xl flex items-center justify-center disabled:opacity-40"
                style={{ background: "var(--accent-green)", color: "#000" }}
              >
                <HiPaperAirplane className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-2 text-[11px] text-center" style={{ color: "var(--text-muted)" }}>
              {t("assistant.disclaimer")}
            </p>
          </form>
        </section>
      )}
    </>
  );
};

export default ChatAssistant;

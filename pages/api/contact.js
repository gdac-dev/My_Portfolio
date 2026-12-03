import nodemailer from "nodemailer";
import { ownerEmail, visitorEmail } from "@/lib/contactEmails";

const RECIPIENT = "arsenedemenou@gmail.com";
const LIMITS = { name: 100, email: 200, subject: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort in-memory rate limit: 5 messages per IP per 10 minutes.
// (Per server instance only. For hard guarantees use Upstash/Vercel KV.)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // avoid unbounded growth
  return recent.length > MAX_PER_WINDOW;
}

// Visitor input is placed inside an HTML email, so it must be escaped.
const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Strip CR/LF so values used in headers (subject) can't be abused.
const oneLine = (s) => s.replace(/[\r\n]+/g, " ").trim();

const str = (v) => (typeof v === "string" ? v.trim() : "");

export default async function ContactAPI(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};

  // Honeypot filled → bot. Pretend success so it doesn't retry.
  if (str(body.website)) {
    return res.status(200).json({ message: "Email sent successfully" });
  }

  const name = str(body.name);
  const email = str(body.email);
  const subject = str(body.subject);
  const message = str(body.message);

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ message: "Invalid email address" });
  }
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    subject.length > LIMITS.subject ||
    message.length > LIMITS.message
  ) {
    return res.status(400).json({ message: "Input too long" });
  }

  const ip =
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";
  if (isRateLimited(ip)) {
    return res.status(429).json({ message: "Too many messages. Please try again later." });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (!smtpUser || !smtpPass) {
    console.error("SMTP credentials not configured");
    return res.status(500).json({ message: "Server configuration error" });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const locale = body.locale === "en" ? "en" : "fr";
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    subject: escapeHtml(subject),
    message: escapeHtml(message).replace(/\n/g, "<br>"),
  };

  // 1. The message itself, to Arsene. If this fails, the visitor sees an error.
  try {
    await transporter.sendMail({
      from: { name: "Portfolio Contact Form", address: smtpUser },
      to: RECIPIENT,
      replyTo: { name: oneLine(name), address: email },
      subject: subject
        ? `Portfolio Contact: ${oneLine(subject)} — from ${oneLine(name)}`
        : `Portfolio Contact Form submission from ${oneLine(name)}`,
      text: `Name: ${name}\nEmail: ${email}\n${subject ? `Subject: ${subject}\n` : ""}\n${message}`,
      html: ownerEmail({ ...safe, locale }),
    });
  } catch (error) {
    console.error("Email sending error:", error);
    return res.status(500).json({
      message: "Could not send the email. Please try again later.",
    });
  }

  // 2. Confirmation to the visitor. The message already reached Arsene, so a failure here
  //    (e.g. a mistyped address) is only logged.
  try {
    const confirmation = visitorEmail({ name: safe.name, plainName: oneLine(name), locale });
    await transporter.sendMail({
      from: { name: "Arsene Demenou", address: smtpUser },
      to: { name: oneLine(name), address: email },
      replyTo: RECIPIENT,
      subject: confirmation.subject,
      text: confirmation.text,
      html: confirmation.html,
    });
  } catch (error) {
    console.error("Confirmation email error:", error);
  }

  return res.status(200).json({ message: "Email sent successfully" });
}

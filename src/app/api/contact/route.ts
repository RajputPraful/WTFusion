import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { type Enquiry, validate } from "@/lib/validate";

export const runtime = "nodejs";

// Basic per-instance rate limit. Use your host's firewall or a shared store for heavier protection.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 5;
}

const reply = (status: number, message: string, extra = {}) => NextResponse.json({ message, ...extra }, { status });
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 10_000) return reply(413, "That message is too long.");
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return reply(400, "The enquiry could not be read. Please try again.");
  }
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string) : "");
  if (str("company")) return reply(200, "Sent");

  const data: Enquiry = { name: str("name"), email: str("email"), phone: str("phone"), subject: str("subject"), message: str("message") };
  const errors = validate(data);
  if (Object.keys(errors).length) return reply(400, "Please correct the marked fields.", { errors });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return reply(429, "Too many enquiries from this connection. Please try again in a few minutes.");

  const { SMTP_HOST, SMTP_PORT = "587", SMTP_USER, SMTP_PASS, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !CONTACT_TO || !(CONTACT_FROM || SMTP_USER)) {
    console.error("Contact form: SMTP_HOST, CONTACT_TO and CONTACT_FROM must be set.");
    return reply(503, "The enquiry form is not connected yet, so your message was not sent.");
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
    await transport.sendMail({
      from: CONTACT_FROM || SMTP_USER,
      to: CONTACT_TO,
      replyTo: { name: oneLine(data.name), address: data.email.trim() },
      subject: `Website enquiry: ${oneLine(data.subject)}`,
      text: `Name: ${oneLine(data.name)}\nEmail: ${data.email.trim()}\nPhone: ${oneLine(data.phone)}\n\n${data.message.trim()}\n`,
    });
    return reply(200, "Sent");
  } catch (err) {
    console.error("Contact form send failed:", err);
    return reply(502, "Your enquiry was not sent. Please try again shortly.");
  }
}

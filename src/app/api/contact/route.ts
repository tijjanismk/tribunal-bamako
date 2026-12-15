import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/contact";
import { contact as t } from "@/content/contact";
import { site } from "@/content/site";
const attempts = new Map<string, { count: number; until: number }>();
const reply = (message: string, status = 200) =>
  Response.json({ message }, { status });
export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success) return reply(t.invalid, 400);
  const d = parsed.data;
  if (d.website) return reply(t.success);
  const ip =
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "local";
  const now = Date.now();
  for (const [k, v] of attempts) if (v.until <= now) attempts.delete(k);
  const limit = attempts.get(ip) || { count: 0, until: now + 900000 };
  if (limit.count >= 5) return reply(t.rate, 429);
  limit.count++;
  attempts.set(ip, limit);
  const {
    SMTP_HOST: host,
    SMTP_PORT,
    SMTP_USER: user,
    SMTP_PASS: pass,
    CONTACT_TO,
  } = process.env;
  if (!host || !user || !pass) {
    if (process.env.NODE_ENV === "development") {
      console.info("Contact (développement)", d);
      return reply(t.dev);
    }
    return reply(t.error, 503);
  }
  const port = Number(SMTP_PORT || 587);
  try {
    await nodemailer
      .createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      })
      .sendMail({
        from: user,
        to: CONTACT_TO || site.email,
        replyTo: d.email,
        subject: d.subject,
        text: d.first + " " + d.last + "\n" + d.email + "\n\n" + d.message,
      });
    return reply(t.success);
  } catch {
    return reply(t.error, 502);
  }
}

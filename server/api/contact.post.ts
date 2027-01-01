// server/api/contact.post.ts
import { z } from "zod";
import type { ContactResult } from "~/types/portfolio";
import { sendContactMail } from "../utils/mailer";

const schema = z.object({
  // no line breaks: the name is used in mail headers
  name: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[^\r\n]+$/),
  email: z.string().trim().email(),
  message: z.string().trim().min(10).max(2000),
});

// Simple in-memory rate limit: 3 attempts per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = recent.length >= MAX_PER_WINDOW;
  if (!limited) recent.push(now);
  hits.set(ip, recent);
  return limited;
}

export default defineEventHandler(async (event): Promise<ContactResult> => {
  const r = schema.safeParse(await readBody(event));
  if (!r.success) {
    setResponseStatus(event, 422);
    return {
      ok: false,
      errors: r.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
    };
  }

  // Behind a reverse proxy, use getRequestIP(event, { xForwardedFor: true })
  if (isRateLimited(getRequestIP(event) ?? "unknown")) {
    setResponseStatus(event, 429);
    return {
      ok: false,
      errors: ["Too many messages. Please try again later."],
    };
  }

  try {
    await sendContactMail(r.data);
    return { ok: true };
  } catch (err) {
    console.error("Contact mail failed:", err);
    setResponseStatus(event, 502);
    return {
      ok: false,
      errors: ["Could not send your message. Please try again later."],
    };
  }
});

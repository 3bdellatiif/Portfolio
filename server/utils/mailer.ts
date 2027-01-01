// server/utils/mailer.ts
import nodemailer from "nodemailer";

interface ContactMail {
  name: string;
  email: string;
  message: string;
}

// visitor input must be escaped before it goes into HTML
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function contactTemplate({ name, email, message }: ContactMail) {
  return `
<div style="background:#f4f4f5;padding:24px;font-family:Arial,sans-serif;color:#18181b">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:8px;overflow:hidden">
    <div style="background:#18181b;color:#ffffff;padding:16px 24px;font-size:18px;font-weight:bold">
      New portfolio message
    </div>
    <div style="padding:24px;font-size:14px;line-height:1.6">
      <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 16px"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <div dir="auto" style="white-space:pre-wrap;word-break:break-word;background:#f4f4f5;padding:16px;border-radius:6px">${escapeHtml(message)}</div>
    </div>
  </div>
</div>`;
}

export async function sendContactMail({ name, email, message }: ContactMail) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !CONTACT_TO) {
    throw new Error("Missing GMAIL_USER, GMAIL_APP_PASSWORD or CONTACT_TO");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  await transporter.sendMail({
    // Gmail sends as your own account; replies go to the visitor
    from: { name: "Contact from portfolio", address: GMAIL_USER },
    replyTo: { name, address: email },
    to: CONTACT_TO,
    subject: `Portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: contactTemplate({ name, email, message }),
  });
}

// server/utils/mailer.ts
import nodemailer, { type Transporter } from "nodemailer";

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

let transporter: Transporter | undefined;

function getTransporter(user: string, pass: string) {
  transporter ??= nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  return transporter;
}

export async function sendContactMail({
  name,
  email,
  message,
}: ContactMessage) {
  const { gmailUser, gmailAppPassword, contactTo } = useRuntimeConfig();

  if (!gmailUser || !gmailAppPassword) {
    throw new Error(
      "Mail is not configured: set NUXT_GMAIL_USER and NUXT_GMAIL_APP_PASSWORD",
    );
  }

  const mailer = getTransporter(gmailUser, gmailAppPassword);

  // 1. The visitor's message, sent to you
  await mailer.sendMail({
    // Gmail sends as the signed-in account, so the visitor goes in replyTo
    from: { name: "Portfolio contact form", address: gmailUser },
    to: contactTo || gmailUser,
    replyTo: { name, address: email },
    subject: `Message from ${name}`,
    // Plain text only, so visitor input is never rendered as HTML
    text: `${message}\n\n${name} <${email}>`,
  });

  // 2. Confirmation to the sender. It contains nothing they typed, so the form
  // can't be used to send custom text to someone else's address.
  try {
    await mailer.sendMail({
      from: { name: "Portfolio contact form", address: gmailUser },
      to: { name: "", address: email },
      replyTo: contactTo || gmailUser,
      subject: "Your message was sent successfully",
      text: "Hi,\n\nYour message was sent successfully. Thanks for reaching out, I'll reply soon.",
      headers: { "Auto-Submitted": "auto-replied" },
    });
  } catch (err) {
    // Your copy already arrived, so don't report the whole submission as failed
    console.error("Confirmation mail failed:", err);
  }
}

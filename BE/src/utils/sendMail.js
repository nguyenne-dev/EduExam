const nodemailer = require("nodemailer");
require("dotenv").config();

async function sendViaResend({ to, subject, html, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;

  const from = process.env.EMAIL_FROM || "EduExam Platform <onboarding@resend.dev>";
  const payload = { from, to: [to], subject, html };
  if (replyTo) payload.reply_to = replyTo;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }
  return true;
}

async function sendViaBrevo({ to, subject, html, replyTo }) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return null;

  const senderEmail = process.env.EMAIL_FROM || process.env.EMAIL_USER;
  if (!senderEmail) {
    throw new Error("BREVO_API_KEY is set but EMAIL_FROM / EMAIL_USER is missing");
  }

  const payload = {
    sender: { name: "EduExam Platform", email: senderEmail },
    to: [{ email: to }],
    subject,
    htmlContent: html,
  };
  if (replyTo) payload.replyTo = { email: replyTo };

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`Brevo API error (${res.status}): ${errText}`);
  }
  return true;
}

const sendMail = async (to, subject, htmlContent, options = {}) => {
  try {
    const { replyTo } = options;

    // 1. Prefer HTTPS Email APIs (never blocked on Render / cloud free tiers)
    if (process.env.RESEND_API_KEY) {
      await sendViaResend({ to, subject, html: htmlContent, replyTo });
      return true;
    }

    if (process.env.BREVO_API_KEY) {
      await sendViaBrevo({ to, subject, html: htmlContent, replyTo });
      return true;
    }

    // 2. Fallback to SMTP (works locally or on hosts allowing outbound SMTP)
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("⚠️ Email credentials not configured; skipping SMTP send.");
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) === 465 : true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });

    const mailOptions = {
      from: `"EduExam Platform" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    };
    if (replyTo) mailOptions.replyTo = replyTo;

    const info = await transporter.sendMail(mailOptions);
    console.log("📩 Email sent:", info.response);
    return true;
  } catch (error) {
    console.error("❌ Send mail error:", error.message || error);
    return false;
  }
};

module.exports = sendMail;

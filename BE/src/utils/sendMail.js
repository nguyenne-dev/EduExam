require("dotenv").config();

/**
 * Gửi email qua Resend HTTP API.
 */
const sendMail = async (to, subject, htmlContent, options = {}) => {
  try {
    const apiKey = (process.env.RESEND_API_KEY || "").trim();
    if (!apiKey) {
      console.warn("⚠️ Chưa cấu hình RESEND_API_KEY; bỏ qua gửi mail.");
      return false;
    }

    const from = (process.env.EMAIL_FROM || "EduExam Platform <eduexam@ntnguyen.io.vn>").trim();
    const payload = {
      from,
      to: [to],
      subject,
      html: htmlContent,
    };

    if (options.replyTo) {
      payload.reply_to = options.replyTo;
    }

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

    console.log("📩 EduExam email sent via Resend to:", to);
    return true;
  } catch (error) {
    console.error("❌ Send mail error:", error.message || error);
    return false;
  }
};

module.exports = sendMail;

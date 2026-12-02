const ContactMessage = require("../models/ContactMessage");
const sendMail = require("../utils/sendMail");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const submitContact = async (req, res) => {
  try {
    const fullname = String(req.body.fullname || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const subject = String(req.body.subject || "").trim() || "Góp ý / Hỗ trợ EduExam";
    const message = String(req.body.message || "").trim();

    if (!fullname || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng điền đầy đủ họ tên, email và nội dung tin nhắn.",
      });
    }

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Định dạng email không hợp lệ.",
      });
    }

    if (fullname.length > 120 || subject.length > 200 || message.length > 3000) {
      return res.status(400).json({
        success: false,
        message: "Nội dung vượt quá độ dài cho phép.",
      });
    }

    const safeName = escapeHtml(fullname);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    // 1. Gửi email xác nhận (auto-reply) về chính người gửi
    const replySent = await sendMail(
      email,
      `[EduExam] Đã nhận được phản hồi: ${subject}`,
      `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
          <h3 style="margin-bottom: 12px;">Xin chào ${safeName},</h3>
          <p>Chúng tôi đã nhận được phản hồi của bạn gửi tới <strong>EduExam Platform</strong> với thông tin sau:</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; margin: 16px 0;">
            <p style="margin: 0 0 8px;"><strong>Chủ đề:</strong> ${safeSubject}</p>
            <p style="margin: 0;"><strong>Nội dung:</strong><br />${safeMessage}</p>
          </div>
          <p>Đội ngũ EduExam sẽ kiểm tra và phản hồi lại bạn trong thời gian sớm nhất.</p>
          <p style="color: #64748b; font-size: 13px; margin-top: 20px;">Đây là email xác nhận tự động từ EduExam Platform.</p>
        </div>
      `
    );

    // 2. Gửi thông báo về hộp thư quản trị (nếu có cấu hình)
    const adminReceiver = process.env.CONTACT_RECEIVER_EMAIL || process.env.EMAIL_USER;
    if (adminReceiver) {
      await sendMail(
        adminReceiver,
        `[EduExam Contact] ${subject} — ${fullname}`,
        `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
            <h3>Phản hồi mới từ người dùng EduExam</h3>
            <p><strong>Họ tên:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Chủ đề:</strong> ${safeSubject}</p>
            <p><strong>Nội dung:</strong><br />${safeMessage}</p>
          </div>
        `,
        { replyTo: email }
      );
    }

    // 3. Lưu lại vào MongoDB để không bao giờ mất phản hồi
    await ContactMessage.create({
      fullname,
      email,
      subject,
      message,
      replyEmailSent: Boolean(replySent),
    });

    return res.status(201).json({
      success: true,
      replyEmailSent: Boolean(replySent),
      message: replySent
        ? "Đã gửi phản hồi thành công! Chúng tôi đã gửi email xác nhận tới hộp thư của bạn."
        : "Đã ghi nhận phản hồi của bạn trên hệ thống.",
    });
  } catch (err) {
    console.error("submitContact error:", err);
    return res.status(500).json({
      success: false,
      message: "Không thể gửi phản hồi lúc này. Vui lòng thử lại sau.",
    });
  }
};

module.exports = { submitContact };

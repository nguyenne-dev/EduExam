const mongoose = require("mongoose");

const ContactMessageSchema = new mongoose.Schema(
  {
    fullname: { type: String, trim: true, required: true, maxlength: 120 },
    email: { type: String, trim: true, lowercase: true, required: true, maxlength: 160 },
    subject: { type: String, trim: true, default: "Góp ý / Hỗ trợ từ EduExam", maxlength: 200 },
    message: { type: String, trim: true, required: true, maxlength: 3000 },
    replyEmailSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ContactMessage", ContactMessageSchema);

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const sendMail = require("../utils/sendMail");
const { validateLogin } = require("../validators/authValidator");
const { validateRegister } = require("../validators/authValidator");

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

const resolveClientBaseUrl = (req) => {
  const configured = process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(",")
        .map((url) => url.trim().replace(/\/$/, ""))
        .filter(Boolean)
    : [];

  const reqOrigin = req?.headers?.origin
    ? String(req.headers.origin).trim().replace(/\/$/, "")
    : "";

  if (reqOrigin && (configured.length === 0 || configured.includes(reqOrigin))) {
    return reqOrigin;
  }

  const nonLocal = configured.find((u) => !/^https?:\/\/localhost(?::\d+)?$/i.test(u));
  return nonLocal || configured[0] || "http://localhost:5173";
};

// Gửi mail xác nhận khi đăng ký (hoặc kích hoạt trực tiếp nếu cloud chặn SMTP)
const sendVerifyMail = async (req, res) => {
  try {
    const fullname = String(req.body.fullname || "").trim();
    const email = normalizeEmail(req.body.email);
    const { password, gender, dob } = req.body;

    // Validate input
    const error = validateRegister({ fullname, email, password, gender, dob });
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    // Kiểm tra nếu email đã tồn tại
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Email đã được sử dụng." });
    }

    // Mã hoá mật khẩu và tạo token xác thực
    const hashedPassword = await bcrypt.hash(password, 10);
    const payload = { fullname, email, password: hashedPassword, gender, dob };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "5m" });

    const clientBaseUrl = resolveClientBaseUrl(req);
    const verifyLink = `${clientBaseUrl}/verify?token=${token}`;

    const safeName = String(fullname || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    const mailSent = await sendMail(
      email,
      "Xác thực tài khoản - EduExam Platform",
      `
        <div style="margin:0;padding:24px 16px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
          <div style="max-width:540px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;padding:28px 30px;">
            <div style="font-size:16px;font-weight:700;color:#0f172a;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:20px;">
              EduExam Platform
            </div>
            <p style="margin:0 0 12px;font-size:14.5px;font-weight:600;color:#0f172a;">Xin chào ${safeName},</p>
            <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#334155;">
              Vui lòng nhấn vào nút bên dưới để hoàn tất kích hoạt tài khoản EduExam của bạn:
            </p>
            <p style="margin:0 0 18px;">
              <a href="${verifyLink}" style="display:inline-block;padding:10px 18px;border-radius:8px;background:#0f172a;color:#ffffff;font-size:13.5px;font-weight:600;text-decoration:none;">Kích hoạt tài khoản</a>
            </p>
            <p style="margin:0 0 10px;font-size:12.5px;color:#64748b;word-break:break-all;">
              Nếu nút không hoạt động, hãy mở liên kết sau: <a href="${verifyLink}" style="color:#0284c7;">${verifyLink}</a>
            </p>
            <p style="margin:0;font-size:13px;color:#64748b;">
              Liên kết có hiệu lực trong <strong>5 phút</strong>.
            </p>
          </div>
        </div>
      `
    );

    if (mailSent) {
      return res.json({
        success: true,
        emailSent: true,
        autoActivated: false,
        message: "Email kích hoạt đã được gửi. Vui lòng kiểm tra hộp thư của bạn.",
      });
    }

    if (process.env.REQUIRE_EMAIL_VERIFICATION === "true") {
      return res.status(500).json({
        success: false,
        message: "Không thể gửi email xác thực lúc này. Vui lòng thử lại sau.",
      });
    }

    // Kích hoạt tài khoản nếu không gửi được email xác thực
    const newUser = new User({
      fullname,
      email,
      password: hashedPassword,
      gender,
      dob,
      status: "ACTIVE",
    });
    await newUser.save();

    return res.status(201).json({
      success: true,
      emailSent: false,
      autoActivated: true,
      message: "Đăng ký thành công! Tài khoản đã được kích hoạt để bạn có thể đăng nhập ngay.",
    });
  } catch (err) {
    console.error("Error in sendVerifyMail:", err);
    return res.status(500).json({ success: false, message: "Đăng ký thất bại. Vui lòng thử lại sau." });
  }
};

// Xác thực token từ email và tạo tài khoản
const verifyAndCreateUser = async (req, res) => {
  try {
    const token = req.query.token || req.body.token;
    if (!token) {
      return res.status(400).json({ success: false, message: "Thiếu token xác thực." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { fullname, password, gender, dob } = decoded;
    const email = normalizeEmail(decoded.email);

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ success: false, message: "Tài khoản này đã được xác thực trước đó." });
    }

    const newUser = new User({
      fullname,
      email,
      password,
      gender,
      dob,
      status: "ACTIVE"
    });

    await newUser.save();
    return res.status(200).json({
      success: true,
      message: "Xác thực email thành công! Bạn có thể đăng nhập ngay bây giờ.",
      user: {
        fullname: newUser.fullname,
        email: newUser.email,
        gender: newUser.gender,
        dob: newUser.dob,
        role: newUser.role,
        status: newUser.status,
        _id: newUser._id,
      }
    });
  } catch (err) {
    console.error("Token verification failed:", err);
    return res.status(400).json({ success: false, message: "Liên kết xác thực không hợp lệ hoặc đã hết hạn." });
  }
};

// Đăng nhập
const login = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const { password } = req.body;

    // Gọi hàm validate
    const errorMessage = validateLogin({ email, password });
    if (errorMessage) {
      return res.status(400).json({ success: false, message: errorMessage });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "Không tìm thấy người dùng" });
    }

    // Kiểm tra trạng thái tài khoản
    if (user.status === "BANNED") {
      return res.status(403).json({ success: false, message: "Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên." });
    }

    if (user.status === "INACTIVE") {
      return res.status(403).json({ success: false, message: "Tài khoản của bạn đang bị vô hiệu hóa." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Mật khẩu không đúng" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    res.status(200).json({
      success: true,
      message: "Đăng nhập thành công",
      token,
      user: {
        id: user._id,
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        gender: user.gender,
        dob: user.dob,
        role: user.role,
        status: user.status,
      }
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

// Lấy thông tin người dùng hiện tại
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password"); // bỏ mật khẩu
    if (!user) {
      return res.status(404).json({ success: false, message: "Không tìm thấy người dùng." });
    }

    res.status(200).json({
      success: true,
      data: user,
      user: user
    });
  } catch (error) {
    console.error("Get me error:", error.message);
    res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

// Lấy tất cả người dùng (bỏ mật khẩu)
const getAllUsers = async (req, res) => {
  try {
    // Lấy user hiện tại từ token (req.user do middleware checkAuth gán vào)
    const currentUser = await User.findById(req.user.id);

    // Kiểm tra quyền
    if (!currentUser || currentUser.role !== "ADMIN") {
      return res.status(403).json({ success: false, message: "Bạn không có quyền truy cập" });
    }

    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    console.error("Get all users error:", error.message);
    res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};


const updateUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const { fullname, gender, dob, password } = req.body;

    const updateData = {
      fullname,
      gender,
      dob,
    };

    // Nếu có password mới thì mã hóa và cập nhật
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    }).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "Không tìm thấy người dùng" });
    }

    res.json({ success: true, message: "Cập nhật thành công", data: updatedUser });
  } catch (error) {
    console.error("Update user error:", error);
    res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

const status = async (req, res) => {
  try {
    const userId = req.params.id;
    const { status } = req.body;
    const validStatus = ["ACTIVE", "INACTIVE", "BANNED"];
    if (!validStatus.includes(status)) {
      return res.status(400).json({ success: false, message: "Trạng thái không hợp lệ, chỉ có thể là ACTIVE - INACTIVE - BANNED" });
    }
    const updateUser = await User.findByIdAndUpdate(userId, { status }, { new: true }).select("-password");
    if (!updateUser) {
      return res.status(404).json({ success: false, message: "Không tìm thấy người dùng" });
    }
    return res.json({ success: true, message: "Cập nhật trạng thái thành công", updateUser });
  } catch (error) {
    console.error("Status update error:", error);
    res.status(500).json({ success: false, message: "Lỗi máy chủ", error: error.message });
  }
};

const role = async (req, res) => {
  try {
    const userId = req.params.id;
    const { role } = req.body;
    const validate = ["USER", "ADMIN"];
    if (!validate.includes(role)) {
      return res.status(400).json({ success: false, message: "Chức vụ không hợp lệ, chỉ có thể là USER hoặc ADMIN" });
    }
    const updatedUser = await User.findByIdAndUpdate(userId, { role }, { new: true }).select("-password");
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "Người dùng không tồn tại"
      });
    }
    return res.status(200).json({ success: true, message: "Cập nhật chức vụ thành công", updatedUser });
  } catch (error) {
    console.error("Role update error:", error);
    res.status(500).json({ success: false, message: "Lỗi máy chủ", error: error.message });
  }
};


const checkAuth = async (req, res) => {
  try {
    const { token, _id } = req.body;

    // Kiểm tra token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Kiểm tra token có khớp với id gửi về không
    if (decoded.id !== _id) {
      return res.status(403).json({ success: false, message: "ID không khớp với token." });
    }

    // Tìm người dùng trong database
    const fUser = await User.findById(_id).select("-password");

    if (!fUser) {
      return res.status(404).json({ success: false, message: "Người dùng không tồn tại." });
    }

    // Nếu hợp lệ
    return res.status(200).json({ success: true, message: "Xác thực thành công!", role: fUser.role, user: fUser });

  } catch (error) {
    console.error("CheckAuth error:", error);
    return res.status(401).json({ success: false, message: "Token không hợp lệ hoặc đã hết hạn." });
  }
};

// Gửi email đặt lại mật khẩu
const sendResetPasswordEmail = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const existing = await User.findOne({ email });
    if (!existing) {
      return res.status(400).json({ success: false, message: "Tài khoản không tồn tại" });
    }

    const payload = { userId: existing._id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });

    const clientBaseUrl = resolveClientBaseUrl(req);
    const resetLink = `${clientBaseUrl}/reset-password?token=${token}`;

    const safeName = String(existing.fullname || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    const sent = await sendMail(
      email,
      "Đặt lại mật khẩu - EduExam Platform",
      `
        <div style="margin:0;padding:24px 16px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
          <div style="max-width:540px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;padding:28px 30px;">
            <div style="font-size:16px;font-weight:700;color:#0f172a;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:20px;">
              EduExam Platform
            </div>
            <p style="margin:0 0 12px;font-size:14.5px;font-weight:600;color:#0f172a;">Xin chào ${safeName},</p>
            <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#334155;">
              Chúng tôi đã nhận được yêu cầu đặt lại mật khẩu cho tài khoản EduExam của bạn. Vui lòng nhấn vào nút bên dưới để tạo mật khẩu mới:
            </p>
            <p style="margin:0 0 18px;">
              <a href="${resetLink}" style="display:inline-block;padding:10px 18px;border-radius:8px;background:#0f172a;color:#ffffff;font-size:13.5px;font-weight:600;text-decoration:none;">Đặt lại mật khẩu</a>
            </p>
            <p style="margin:0 0 10px;font-size:12.5px;color:#64748b;word-break:break-all;">
              Nếu nút không hoạt động, hãy mở liên kết sau: <a href="${resetLink}" style="color:#0284c7;">${resetLink}</a>
            </p>
            <p style="margin:0;font-size:13px;color:#64748b;">
              Liên kết có hiệu lực trong <strong>15 phút</strong>.
            </p>
          </div>
        </div>
      `
    );

    if (!sent) {
      return res.status(500).json({ success: false, message: "Không thể gửi email. Vui lòng thử lại sau." });
    }

    res.status(200).json({ success: true, message: "Đã gửi email đặt lại mật khẩu, vui lòng kiểm tra hộp thư." });

  } catch (error) {
    console.error("sendResetPasswordEmail error:", error);
    return res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

const rePass = async (req, res) => {
  try {
    const token = req.query.token || req.body.token;
    const { password } = req.body;

    if (!token) {
      return res.status(400).json({ success: false, message: "Thiếu mã xác nhận token" });
    }

    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Mật khẩu phải có ít nhất 6 ký tự",
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ success: false, message: "Token không hợp lệ hoặc đã hết hạn" });
    }

    const { userId } = decoded;
    const userExist = await User.findById(userId);
    if (!userExist) {
      return res.status(400).json({ success: false, message: "Không tìm thấy người dùng" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.findByIdAndUpdate(userId, { password: hashedPassword });
    return res.status(200).json({ success: true, message: "Đã cập nhật mật khẩu thành công!" });
  } catch (error) {
    console.error("rePass error:", error);
    return res.status(500).json({ success: false, message: "Lỗi máy chủ" });
  }
};

module.exports = {
  sendVerifyMail,
  verifyAndCreateUser,
  login,
  getMe,
  getAllUsers,
  checkAuth,
  updateUser,
  sendResetPasswordEmail,
  rePass,
  status,
  role, //Chỉ admin
};

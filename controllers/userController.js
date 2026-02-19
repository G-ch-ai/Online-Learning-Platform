const User = require("../models/userModel");
const Course = require("../models/courseModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register User
exports.registerUser = async (req, res) => {
  const { name, email, mobile, password, type } = req.body;

  try {
    // Check if email or mobile already exists
    const userExists = await User.findOne({
      $or: [{ email }, { mobile }],
    });

    if (userExists) {
      return res.status(400).json({ msg: "User with this email or mobile already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = await User.create({
      name,
      email,
      mobile,
      password: hashedPassword,
      type,
    });

    res.status(201).json({
      msg: "User registered successfully",
      user: newUser,
    });

  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// Login User with Email or Mobile
exports.loginUser = async (req, res) => {
  const { emailOrMobile, password } = req.body;

  try {
    // Find user by email or mobile
    const user = await User.findOne({
      $or: [{ email: emailOrMobile }, { mobile: emailOrMobile }],
    });

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      msg: "Login successful",
      token,
      user,
    });

  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
    console.error("Login Error:", err);

  }
};

const sendEmail = require("../utils/sendEmail");


// controllers/userController.js
exports.forgotPassword = async (req, res) => {
  const { emailOrMobile } = req.body;

  try {
    const user = await User.findOne({
      $or: [{ email: emailOrMobile }, { mobile: emailOrMobile }],
    });

    if (!user) return res.status(404).json({ msg: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // ⏰ Set expiry 10 minutes later

    await user.save();

    await sendEmail(
      user.email,
      "Your OTP for Password Reset",
      `Your OTP is: ${otp}`
    );

    res.json({ msg: "OTP sent to your email or mobile" });
  } catch (err) {
    res.status(500).json({ msg: "Error sending OTP", error: err.message });
  }
};



exports.verifyOtp = async (req, res) => {
  const { emailOrMobile, otp } = req.body;

  try {
    const user = await User.findOne({
      $or: [{ email: emailOrMobile }, { mobile: emailOrMobile }],
    });

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    console.log("Stored OTP:", user.otp);
    console.log("User Provided OTP:", otp);
    console.log("OTP Expiry:", user.otpExpiry);
    console.log("Current Time:", Date.now());

    if (
      user.otp !== otp ||
      !user.otpExpiry || 
      new Date(user.otpExpiry).getTime() < Date.now()
    ) {
      return res.status(400).json({ msg: "Invalid or expired OTP" });
    }

    // OTP is valid
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    res.json({ msg: "✅ OTP verified. You can now reset your password." });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};



exports.resetPassword = async (req, res) => {
  const { emailOrMobile, newPassword } = req.body;

  console.log("Received reset password request:", req.body); // ✅ Log request body

  try {
    const user = await User.findOne({
      $or: [{ email: emailOrMobile }, { mobile: emailOrMobile }],
    });

    if (!user) {
      console.log("❌ User not found");
      return res.status(404).json({ msg: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    await user.save();

    console.log("✅ Password reset successful");
    res.json({ msg: "✅ Password has been reset successfully." });
  } catch (err) {
    console.error("❌ Server error:", err); // ✅ Show exact error in console
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// Admin Register
exports.registerAdmin = async (req, res) => {
  const { name, email, mobile, password, secretCode } = req.body;

  if (secretCode !== process.env.ADMIN_SECRET) {
    return res.status(403).json({ msg: "❌ Unauthorized: Invalid secret code" });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "⚠️ Admin already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await User.create({
      name,
      email,
      mobile,
      password: hashedPassword,
      type: "admin", // Forcefully assign admin role
    });

    res.status(201).json({ msg: "✅ Admin registered successfully", admin: newAdmin });
  } catch (error) {
    res.status(500).json({ msg: "❌ Server error", error: error.message });
  }
};

// Admin Login
exports.loginAdmin = async (req, res) => {
  const { email, password, secretCode } = req.body;

  try {
    if (secretCode !== process.env.ADMIN_SECRET) {
      return res.status(403).json({ msg: "Forbidden: Invalid secret code" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "Admin not found" });

    if (user.type !== "admin") {
      return res.status(403).json({ msg: "User is not an admin" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.type }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ msg: "Admin login successful", token, user });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// Dashboard Info for any logged-in user
exports.getDashboardInfo = async (req, res) => {
  try {
    const user = req.user; // from authMiddleware

    let dashboard = {
      name: user.name,
      email: user.email,
      type: user.type,
    };

    if (user.type === "student" || user.type === "teacher") {
      // Include enrolled courses
      const enrolledCourses = await Course.find({ enrolled: user._id });
      dashboard.totalEnrolledCourses = enrolledCourses.length;
      dashboard.enrolledCourses = enrolledCourses.map(course => ({
        title: course.C_title,
        educator: course.C_educator,
        price: course.C_price
      }));
    }

    if (user.type === "teacher") {
      const myCourses = await Course.find({ C_educator: user.name });
      dashboard.myCourses = myCourses.map(course => ({
        title: course.C_title,
        enrolledCount: course.enrolled.length,
      }));
    }

    if (user.type === "admin") {
      const totalUsers = await User.countDocuments();
      const totalCourses = await Course.countDocuments();
      dashboard.totalUsers = totalUsers;
      dashboard.totalCourses = totalCourses;
    }

    res.json({ dashboard });
  } catch (err) {
    res.status(500).json({ msg: "Failed to load dashboard", error: err.message });
  }
};
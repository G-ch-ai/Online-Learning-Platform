// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// Main auth middleware to verify token and attach user to request
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    req.user = user; // Attach full user object to request
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid", error: err.message });
  }
};

// Middleware to allow only teachers
const teacherOnly = (req, res, next) => {
  if (req.user?.type !== "teacher") {
    return res.status(403).json({ msg: "Access denied. Only teachers allowed." });
  }
  next();
};

// Middleware to allow only admins
const adminOnly = (req, res, next) => {
  if (req.user?.type !== "admin") {
    return res.status(403).json({ msg: "Access denied. Only admins allowed." });
  }
  next();
};

module.exports = {
  authMiddleware,
  teacherOnly,
  adminOnly,
};

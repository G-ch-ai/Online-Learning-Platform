const express = require("express");
const router = express.Router();
const { registerUser, loginUser, forgotPassword, verifyOtp, resetPassword, registerAdmin, loginAdmin, getDashboardInfo } = require("../controllers/userController");
const { authMiddleware } = require("../middleware/authMiddleware");

router.post("/register-admin", registerAdmin);
router.post("/login-admin", loginAdmin)
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password", resetPassword);
router.get("/dashboard", authMiddleware, getDashboardInfo);

module.exports = router;

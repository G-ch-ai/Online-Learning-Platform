const express = require("express");
const router = express.Router();
const { authMiddleware, adminOnly } = require("../middleware/authMiddleware");
const {
  getAllUsers,
  deleteUser,
  getAllCourses,
  deleteCourse
} = require("../controllers/adminController");

router.get("/users", authMiddleware, adminOnly, getAllUsers);
router.delete("/users/:id", authMiddleware, adminOnly, deleteUser);

router.get("/courses", authMiddleware, adminOnly, getAllCourses);
router.delete("/courses/:id", authMiddleware, adminOnly, deleteCourse);

module.exports = router;

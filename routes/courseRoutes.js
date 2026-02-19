const express = require("express");
const router = express.Router();

// Import all controllers
const {
  addCourse,
  updateCourse,
  addSectionToCourse,
  deleteCourse,
  getMyCourses,
  getAllCourses,
  enrollCourse,
  deEnrollCourse,
  getEnrolledCourses
} = require("../controllers/courseController");

// Import middleware
const { authMiddleware } = require("../middleware/authMiddleware");

// Routes
router.post("/add", authMiddleware, addCourse);
router.put("/update/:id", authMiddleware, updateCourse);
router.post("/add-section/:id", authMiddleware, addSectionToCourse)
router.delete("/delete/:id", authMiddleware, deleteCourse);
router.get("/my-courses", authMiddleware, getMyCourses);
router.get("/all", getAllCourses);

//Enroll or DeEnroll Courses 
router.post("/enroll/:id", authMiddleware, enrollCourse);
router.post("/de-enroll/:id", authMiddleware, deEnrollCourse);

router.get("/enrolled-courses", authMiddleware, getEnrolledCourses);

module.exports = router;

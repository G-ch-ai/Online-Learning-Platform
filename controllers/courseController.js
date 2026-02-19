// controllers/courseController.js
const Course = require("../models/courseModel");

// Add Course (Teacher only)
exports.addCourse = async (req, res) => {
  try {
    const { C_title, C_description, C_categories, C_price } = req.body;

    const newCourse = await Course.create({
      C_title,
      C_description,
      C_categories,
      C_price,
      C_educator: req.user.name, // teacher's name from token
    });

    res.status(201).json({ msg: "Course added", course: newCourse });
  } catch (err) {
    res.status(500).json({ msg: "Error adding course", error: err.message });
  }
};

// Update Course (Teacher only)
exports.updateCourse = async (req, res) => {
  const { id } = req.params;
  const { C_title, C_description, C_price, C_categories } = req.body;

  try {
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ msg: "Course not found" });

    if (course.C_educator !== req.user.name)
      return res.status(403).json({ msg: "Access denied" });

    course.C_title = C_title || course.C_title;
    course.C_description = C_description || course.C_description;
    course.C_price = C_price || course.C_price;
    course.C_categories = C_categories || course.C_categories;

    await course.save();

    res.json({ msg: "Course updated successfully", course });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

//  to Append Section to a Course

exports.addSectionToCourse = async (req, res) => {
  const { id } = req.params; // course ID
  const { title, lessons } = req.body; // new section

  try {
    const course = await Course.findById(id);
    if (!course) return res.status(404).json({ msg: "Course not found" });

    if (course.C_educator !== req.user.name) {
      return res.status(403).json({ msg: "Only the course owner can add sections" });
    }

    course.sections.push({ title, lessons });
    await course.save();

    res.status(200).json({ msg: "Section added", course });
  } catch (err) {
    res.status(500).json({ msg: "Error adding section", error: err.message });
  }
};


// Delete Course (Teacher only)
exports.deleteCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ msg: "Course not found" });
    }

    // Only the educator who created the course can delete it
    if (course.C_educator !== req.user.name) {
      return res.status(403).json({ msg: "Access denied. Only the creator can delete the course." });
    }

    await course.deleteOne();

    res.status(200).json({ msg: "Course deleted successfully" });
  } catch (err) {
    console.error("Error deleting course:", err);  // 👈 Log it for debugging
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};



// View Own Courses (Teacher only)
exports.getMyCourses = async (req, res) => {
  try {
    const courses = await Course.find({ C_educator: req.user.name });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// Get All Courses (Public for Users)
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();

    if (courses.length === 0) {
      return res.status(404).json({ msg: "No courses available" });
    }

    res.json({ courses });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


//Enroll or DeEnroll Courses 

// Enroll in a Course
exports.enrollCourse = async (req, res) => {
  const courseId = req.params.id;

  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ msg: "Course not found" });

    const alreadyEnrolled = course.enrolled.includes(req.user._id);
    if (alreadyEnrolled)
      return res.status(400).json({ msg: "Already enrolled in this course" });

    course.enrolled.push(req.user._id);
    await course.save();

    res.json({ msg: "Enrolled successfully", course });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// De-enroll from a Course
exports.deEnrollCourse = async (req, res) => {
  const courseId = req.params.id;

  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ msg: "Course not found" });

    const isEnrolled = course.enrolled.includes(req.user._id);
    if (!isEnrolled)
      return res.status(400).json({ msg: "You are not enrolled in this course" });

    course.enrolled = course.enrolled.filter(
      (userId) => userId.toString() !== req.user._id.toString()
    );
    await course.save();

    res.json({ msg: "De-enrolled successfully", course });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


// Get all enrolled courses for current user
exports.getEnrolledCourses = async (req, res) => {
  try {
    const courses = await Course.find({ enrolled: req.user._id });

    if (courses.length === 0) {
      return res.json({ msg: "You have not enrolled in any courses yet." });
    }

    res.json({ enrolledCourses: courses });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

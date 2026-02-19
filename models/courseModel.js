const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  C_title: { type: String, required: true },
  C_description: { type: String },
  C_categories: { type: String },
  C_price: { type: Number },
  C_educator: { type: String }, // teacher name
  enrolled: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  sections: [
    {
      title: { type: String, required: true },
      lessons: [{ type: String }]
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);

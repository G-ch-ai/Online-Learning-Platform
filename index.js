const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Important to parse JSON body

// Routes
const userRoutes = require("./routes/userRoutes"); // ✅ Correct file
app.use("/api/users", userRoutes); // ✅ Route prefix

const courseRoutes = require("./routes/courseRoutes");
app.use("/api/courses", courseRoutes);

app.get("/", (req, res) => {
  res.send("OLP Backend Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

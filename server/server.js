const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const problemRoutes = require("./routes/problemRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const studyLogRoutes = require("./routes/studyLogRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

dotenv.config();

// Connect Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Placement Prep Tracker API Running");
});

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/problems", problemRoutes);

app.use("/api/subjects", subjectRoutes);

app.use("/api/studylogs", studyLogRoutes);

app.use("/api/dashboard", dashboardRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
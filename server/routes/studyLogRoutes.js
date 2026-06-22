const express = require("express");
const router = express.Router();

const {
  createStudyLog,
  getStudyLogs,
  deleteStudyLog,
} = require("../controllers/studyLogController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createStudyLog);

router.get("/", protect, getStudyLogs);

router.delete("/:id", protect, deleteStudyLog);

module.exports = router;
const StudyLog = require("../models/StudyLog");

// Create Study Log
const createStudyLog = async (req, res) => {
  try {
    const { hours, topic, notes } = req.body;

    const studyLog = await StudyLog.create({
      hours,
      topic,
      notes,
      user: req.user._id,
    });

    res.status(201).json(studyLog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Study Logs
const getStudyLogs = async (req, res) => {
  try {
    const logs = await StudyLog.find({
      user: req.user._id,
    });

    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Study Log
const deleteStudyLog = async (req, res) => {
  try {
    await StudyLog.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Study Log Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createStudyLog,
  getStudyLogs,
  deleteStudyLog,
};
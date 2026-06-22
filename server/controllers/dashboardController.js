const Problem = require("../models/Problem");
const Subject = require("../models/Subject");
const StudyLog = require("../models/StudyLog");

const getDashboardStats = async (req, res) => {
  try {
    const totalProblems = await Problem.countDocuments({
      user: req.user._id,
    });

    const solvedProblems = await Problem.countDocuments({
      user: req.user._id,
      status: "Solved",
    });

    const subjects = await Subject.find({
      user: req.user._id,
    });

    const studyLogs = await StudyLog.find({
      user: req.user._id,
    });

    const totalStudyHours = studyLogs.reduce(
      (sum, log) => sum + log.hours,
      0
    );

    const averageProgress =
      subjects.length > 0
        ? subjects.reduce(
            (sum, subject) => sum + subject.progress,
            0
          ) / subjects.length
        : 0;

    res.status(200).json({
      totalProblems,
      solvedProblems,
      totalSubjects: subjects.length,
      averageProgress,
      totalStudyHours,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
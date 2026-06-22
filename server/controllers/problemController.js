const Problem = require("../models/Problem");

// Create Problem
const createProblem = async (req, res) => {
  try {
    const { title, topic, difficulty, platform, status } = req.body;

    const problem = await Problem.create({
      title,
      topic,
      difficulty,
      platform,
      status,
      user: req.user._id,
    });

    res.status(201).json(problem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Problems
const getProblems = async (req, res) => {
  try {
    const problems = await Problem.find({
      user: req.user._id,
    });

    res.status(200).json(problems);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Problem
const updateProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        message: "Problem Not Found",
      });
    }

    const updatedProblem = await Problem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedProblem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Problem
const deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        message: "Problem Not Found",
      });
    }

    await Problem.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Problem Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createProblem,
  getProblems,
  updateProblem,
  deleteProblem,
};
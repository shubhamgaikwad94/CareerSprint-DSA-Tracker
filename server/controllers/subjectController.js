const Subject = require("../models/Subject");

// Create Subject
const createSubject = async (req, res) => {
  try {
    const { subject, progress } = req.body;

    const newSubject = await Subject.create({
      subject,
      progress,
      user: req.user._id,
    });

    res.status(201).json(newSubject);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Subjects
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({
      user: req.user._id,
    });

    res.status(200).json(subjects);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Subject
const updateSubject = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({
        message: "Subject Not Found",
      });
    }

    const updatedSubject = await Subject.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedSubject);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Subject
const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({
        message: "Subject Not Found",
      });
    }

    await Subject.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Subject Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createSubject,
  getSubjects,
  updateSubject,
  deleteSubject,
};
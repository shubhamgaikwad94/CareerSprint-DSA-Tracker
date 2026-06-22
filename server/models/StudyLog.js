const mongoose = require("mongoose");

const studyLogSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      default: Date.now,
    },

    hours: {
      type: Number,
      required: true,
    },

    topic: {
      type: String,
      required: true,
    },

    notes: {
      type: String,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "StudyLog",
  studyLogSchema
);
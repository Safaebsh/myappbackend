const mongoose = require("mongoose");

const evaluationSchema = new mongoose.Schema({
  note: {
    type: Number,
    required: true
  },

  commentaire: {
    type: String
  },

  dateEvaluation: {
    type: Date,
    default: Date.now
  },

  projet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true
  },

  enseignant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Evaluation", evaluationSchema);
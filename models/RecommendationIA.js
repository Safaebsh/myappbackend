const mongoose = require("mongoose");

const recommendationIASchema = new mongoose.Schema({
  etudiant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  projet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true
  },

  score: {
    type: Number,
    required: true
  },

  commentaire: {
    type: String,
    default: ""
  },

  dateRecommendation: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model("RecommendationIA", recommendationIASchema);
const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema({
  description: {
    type: String,
    default: ""
  },

  dateCreation: {
    type: Date,
    default: Date.now
  },

  etudiant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },

  projets: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project"
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Portfolio", portfolioSchema);
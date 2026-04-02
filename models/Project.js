const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  dateDepot: {
    type: Date,
    default: Date.now,
  },
  statut: {
    type: String,
    enum: ["en_attente", "valide", "refuse", "archive"],
    default: "en_attente",
  },
  fichier: {
    type: String,
    default: "",
  },
  technologies: {
    type: [String],
    default: [],
  },
  dateValidation: {
    type: Date,
    default: null,
  },
  noteFinale: {
    type: Number,
    default: null,
  },
  etudiant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  encadrant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
  },
});

module.exports = mongoose.model("Project", projectSchema);
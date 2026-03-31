const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  dateDepot: {
    type: Date,
    default: Date.now,
  },
  statut: {
    type: String,
    enum: ["en_attente", "valide", "refuse"],
    default: "en_attente",
  },
  fichier: {
    type: String,
  },
  technologies: [
    {
      type: String,
    },
  ],
  dateValidation: {
    type: Date,
  },
  noteFinale: {
    type: Number,
  },

  // relations
  etudiant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  enseignant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("Project", projectSchema);
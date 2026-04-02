const mongoose = require("mongoose");

const statistiqueSchema = new mongoose.Schema({
  totalUtilisateurs: {
    type: Number,
    default: 0
  },
  totalEtudiants: {
    type: Number,
    default: 0
  },
  totalEnseignants: {
    type: Number,
    default: 0
  },
  totalAdmins: {
    type: Number,
    default: 0
  },
  totalProjets: {
    type: Number,
    default: 0
  },
  projetsEnAttente: {
    type: Number,
    default: 0
  },
  projetsValides: {
    type: Number,
    default: 0
  },
  projetsRefuses: {
    type: Number,
    default: 0
  },
  totalEvaluations: {
    type: Number,
    default: 0
  },
  totalPortfolios: {
    type: Number,
    default: 0
  },
  dateGeneration: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Statistique", statistiqueSchema);
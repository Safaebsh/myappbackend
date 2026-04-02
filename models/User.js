const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  motDePasse: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["etudiant", "enseignant", "admin"],
    default: "etudiant"
  },

  niveau: {
    type: String
  },

  specialite: {
    type: String
  },

  competences: {
    type: [String],
    default: []
  },

  grade: {
    type: String
  },

  departement: {
    type: String
  },

  dateCreation: {
    type: Date,
    default: Date.now
  }
});

userSchema.methods.generateToken = function () {
  return jwt.sign(
    {
      id: this._id,
      role: this.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

module.exports = mongoose.model("User", userSchema);
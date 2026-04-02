const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

/**
 * @desc Register new user
 * @route POST /api/auth/register
 * @access Public
 */
module.exports.register = asyncHandler(async (req, res) => {
  const {
    nom,
    email,
    motDePasse,
    role,
    niveau,
    specialite,
    competences,
    grade,
    departement
  } = req.body;

  if (!nom || !email || !motDePasse) {
    return res.status(400).json({
      message: "nom, email et motDePasse sont obligatoires"
    });
  }

  let user = await User.findOne({ email });

  if (user) {
    return res.status(400).json({
      message: "Cet utilisateur existe déjà"
    });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(motDePasse, salt);

  user = new User({
    nom,
    email,
    motDePasse: hashedPassword,
    role,
    niveau,
    specialite,
    competences,
    grade,
    departement
  });

  const result = await user.save();
  const token = user.generateToken();

  const { motDePasse: pwd, ...other } = result._doc;

  res.status(201).json({
    message: "Inscription réussie",
    user: other,
    token
  });
});

/**
 * @desc Login user
 * @route POST /api/auth/login
 * @access Public
 */
module.exports.login = asyncHandler(async (req, res) => {
  const { email, motDePasse } = req.body;

  if (!email || !motDePasse) {
    return res.status(400).json({
      message: "email et motDePasse sont obligatoires"
    });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "Email ou mot de passe invalide"
    });
  }

  const isPasswordMatch = await bcrypt.compare(motDePasse, user.motDePasse);

  if (!isPasswordMatch) {
    return res.status(400).json({
      message: "Email ou mot de passe invalide"
    });
  }

  const token = user.generateToken();
  const { motDePasse: pwd, ...other } = user._doc;

  res.status(200).json({
    message: "Connexion réussie",
    user: other,
    token
  });
});
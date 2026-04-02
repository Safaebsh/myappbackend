const asyncHandler = require("express-async-handler");
const Portfolio = require("../models/Portfolio");

/**
 * @desc Créer un portfolio
 * @route POST /api/portfolios
 * @access Private
 */
const createPortfolio = asyncHandler(async (req, res) => {
  const { description, etudiant, projets } = req.body;

  const existingPortfolio = await Portfolio.findOne({ etudiant });

  if (existingPortfolio) {
    return res.status(400).json({
      message: "Cet étudiant possède déjà un portfolio"
    });
  }

  const portfolio = new Portfolio({
    description,
    etudiant,
    projets
  });

  const result = await portfolio.save();

  res.status(201).json(result);
});

/**
 * @desc Afficher tous les portfolios
 * @route GET /api/portfolios
 * @access Public
 */
const getAllPortfolios = asyncHandler(async (req, res) => {
  const portfolios = await Portfolio.find()
    .populate("etudiant", "nom email")
    .populate("projets", "titre description statut");

  res.status(200).json(portfolios);
});

/**
 * @desc Afficher un portfolio par id
 * @route GET /api/portfolios/:id
 * @access Public
 */
const getPortfolioById = asyncHandler(async (req, res) => {
  const portfolio = await Portfolio.findById(req.params.id)
    .populate("etudiant", "nom email")
    .populate("projets", "titre description statut");

  if (!portfolio) {
    return res.status(404).json({
      message: "Portfolio introuvable"
    });
  }

  res.status(200).json(portfolio);
});

/**
 * @desc Modifier un portfolio
 * @route PUT /api/portfolios/:id
 * @access Private
 */
const updatePortfolio = asyncHandler(async (req, res) => {
  const updatedPortfolio = await Portfolio.findByIdAndUpdate(
    req.params.id,
    {
      description: req.body.description,
      projets: req.body.projets
    },
    { new: true, runValidators: true }
  )
    .populate("etudiant", "nom email")
    .populate("projets", "titre description statut");

  if (!updatedPortfolio) {
    return res.status(404).json({
      message: "Portfolio introuvable"
    });
  }

  res.status(200).json(updatedPortfolio);
});

/**
 * @desc Supprimer un portfolio
 * @route DELETE /api/portfolios/:id
 * @access Private
 */
const deletePortfolio = asyncHandler(async (req, res) => {
  const portfolio = await Portfolio.findById(req.params.id);

  if (!portfolio) {
    return res.status(404).json({
      message: "Portfolio introuvable"
    });
  }

  await Portfolio.findByIdAndDelete(req.params.id);

  res.status(200).json({
    message: "Portfolio supprimé avec succès"
  });
});

module.exports = {
  createPortfolio,
  getAllPortfolios,
  getPortfolioById,
  updatePortfolio,
  deletePortfolio
};
const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Project = require("../models/Project");
const RecommendationIA = require("../models/RecommendationIA");

/**
 * @desc Générer des recommandations pour un étudiant
 * @route POST /api/recommendations/:etudiantId
 * @access Public
 */
const generateRecommendations = asyncHandler(async (req, res) => {
  const { etudiantId } = req.params;

  const etudiant = await User.findById(etudiantId);

  if (!etudiant) {
    return res.status(404).json({ message: "Étudiant introuvable" });
  }

  if (etudiant.role !== "etudiant") {
    return res.status(400).json({ message: "Cet utilisateur n'est pas un étudiant" });
  }

  const competencesEtudiant = etudiant.competences || [];
  const projets = await Project.find();

  await RecommendationIA.deleteMany({ etudiant: etudiantId });

  const recommendations = [];

  for (const projet of projets) {
    const technologiesProjet = projet.technologies || [];

    const commonSkills = technologiesProjet.filter(tech =>
      competencesEtudiant.includes(tech)
    );

    const score = commonSkills.length;

    if (score > 0) {
      const recommendation = new RecommendationIA({
        etudiant: etudiantId,
        projet: projet._id,
        score,
        commentaire: `Projet recommandé car ${score} technologie(s) en commun avec les compétences de l'étudiant.`
      });

      const savedRecommendation = await recommendation.save();
      recommendations.push(savedRecommendation);
    }
  }

  const populatedRecommendations = await RecommendationIA.find({ etudiant: etudiantId })
    .populate("etudiant", "nom email competences")
    .populate("projet", "titre description technologies statut")
    .sort({ score: -1 });

  res.status(200).json(populatedRecommendations);
});

/**
 * @desc Afficher toutes les recommandations
 * @route GET /api/recommendations
 * @access Public
 */
const getAllRecommendations = asyncHandler(async (req, res) => {
  const recommendations = await RecommendationIA.find()
    .populate("etudiant", "nom email")
    .populate("projet", "titre technologies")
    .sort({ score: -1 });

  res.status(200).json(recommendations);
});

/**
 * @desc Afficher les recommandations d'un étudiant
 * @route GET /api/recommendations/student/:etudiantId
 * @access Public
 */
const getRecommendationsByStudent = asyncHandler(async (req, res) => {
  const recommendations = await RecommendationIA.find({ etudiant: req.params.etudiantId })
    .populate("etudiant", "nom email competences")
    .populate("projet", "titre description technologies statut")
    .sort({ score: -1 });

  res.status(200).json(recommendations);
});

/**
 * @desc Supprimer une recommandation
 * @route DELETE /api/recommendations/:id
 * @access Public
 */
const deleteRecommendation = asyncHandler(async (req, res) => {
  const recommendation = await RecommendationIA.findById(req.params.id);

  if (!recommendation) {
    return res.status(404).json({ message: "Recommandation introuvable" });
  }

  await RecommendationIA.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: "Recommandation supprimée avec succès" });
});

module.exports = {
  generateRecommendations,
  getAllRecommendations,
  getRecommendationsByStudent,
  deleteRecommendation
};
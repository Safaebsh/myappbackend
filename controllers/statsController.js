const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Project = require("../models/Project");
const Evaluation = require("../models/Evaluation");
const Portfolio = require("../models/Portfolio");

/**
 * @desc Get global statistics
 * @route GET /api/stats
 * @access Private/Admin
 */
const getStatistics = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalStudents = await User.countDocuments({ role: "etudiant" });
  const totalTeachers = await User.countDocuments({ role: "enseignant" });
  const totalAdmins = await User.countDocuments({ role: "admin" });

  const totalProjects = await Project.countDocuments();
  const pendingProjects = await Project.countDocuments({ statut: "en_attente" });
  const validatedProjects = await Project.countDocuments({ statut: "valide" });
  const refusedProjects = await Project.countDocuments({ statut: "refuse" });

  const totalEvaluations = await Evaluation.countDocuments();
  const totalPortfolios = await Portfolio.countDocuments();

  res.status(200).json({
    utilisateurs: {
      total: totalUsers,
      etudiants: totalStudents,
      enseignants: totalTeachers,
      admins: totalAdmins
    },
    projets: {
      total: totalProjects,
      en_attente: pendingProjects,
      valides: validatedProjects,
      refuses: refusedProjects
    },
    evaluations: {
      total: totalEvaluations
    },
    portfolios: {
      total: totalPortfolios
    }
  });
});

module.exports = {
  getStatistics
};
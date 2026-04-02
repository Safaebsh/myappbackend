const express = require("express");
const router = express.Router();

const {
  generateRecommendations,
  getAllRecommendations,
  getRecommendationsByStudent,
  deleteRecommendation
} = require("../controllers/recommendationController");

router.get("/", getAllRecommendations);
router.get("/student/:etudiantId", getRecommendationsByStudent);
router.post("/:etudiantId", generateRecommendations);
router.delete("/:id", deleteRecommendation);

module.exports = router;
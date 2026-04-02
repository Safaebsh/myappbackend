const express = require("express");
const router = express.Router();

const {
  getAllEvaluations,
  createEvaluation,
  deleteEvaluation
} = require("../controllers/evaluationController");

router.get("/", getAllEvaluations);

router.post("/", createEvaluation);

router.delete("/:id", deleteEvaluation);

module.exports = router;
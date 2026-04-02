const express = require("express");
const router = express.Router();

const {
  getAllEvaluations,
  createEvaluation,
  deleteEvaluation
} = require("../controllers/evaluationController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, getAllEvaluations);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("enseignant", "admin"),
  createEvaluation
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteEvaluation
);

module.exports = router;
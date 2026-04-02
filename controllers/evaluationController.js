const asyncHandler = require("express-async-handler");
const Evaluation = require("../models/Evaluation");

/**
 * GET all evaluations
 */
const getAllEvaluations = asyncHandler(async (req, res) => {
  const evaluations = await Evaluation.find()
    .populate("projet", "titre")
    .populate("enseignant", "nom email");

  res.status(200).json(evaluations);
});

/**
 * CREATE evaluation
 */
const createEvaluation = asyncHandler(async (req, res) => {

  const { note, commentaire, projet, enseignant } = req.body;

  const evaluation = new Evaluation({
    note,
    commentaire,
    projet,
    enseignant
  });

  const result = await evaluation.save();

  res.status(201).json(result);
});

/**
 * DELETE evaluation
 */
const deleteEvaluation = asyncHandler(async (req, res) => {

  const evaluation = await Evaluation.findById(req.params.id);

  if (!evaluation) {
    return res.status(404).json({ message: "Evaluation not found" });
  }

  await Evaluation.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: "Evaluation deleted" });
});

module.exports = {
  getAllEvaluations,
  createEvaluation,
  deleteEvaluation
};
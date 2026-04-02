const asyncHandler = require("express-async-handler");
const Project = require("../models/Project");

/**
 * @desc Valider ou refuser un projet
 * @route PUT /api/projects/:id/validate
 * @access Private (enseignant / admin)
 */
const validateProject = asyncHandler(async (req, res) => {
  const { statut, noteFinale } = req.body;

  const project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Projet introuvable" });
  }

  if (!["valide", "refuse"].includes(statut)) {
    return res.status(400).json({ message: "Statut invalide" });
  }

  project.statut = statut;
  project.dateValidation = new Date();
  project.noteFinale = noteFinale ?? project.noteFinale;
  project.encadrant = req.user.id;

  await project.save();

  res.status(200).json({
    message: "Projet évalué avec succès",
    project
  });
});

/**
 * @desc Get all projects
 * @route GET /api/projects
 * @access Public
 */
const getAllProjects = asyncHandler(async (req, res) => {
  const { statut } = req.query;

  let projects;

  if (statut) {
    projects = await Project.find({ statut })
      .populate("etudiant", "_id nom email")
      .populate("encadrant", "_id nom email");
  } else {
    projects = await Project.find()
      .populate("etudiant", "_id nom email")
      .populate("encadrant", "_id nom email");
  }

  res.status(200).json(projects);
});

/**
 * @desc Get project by id
 * @route GET /api/projects/:id
 * @access Public
 */
const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate("etudiant", "_id nom email")
    .populate("encadrant", "_id nom email");

  if (!project) {
    return res.status(404).json({ message: "Projet introuvable" });
  }

  res.status(200).json(project);
});

/**
 * @desc Create new project
 * @route POST /api/projects
 * @access Private
 */
const createProject = asyncHandler(async (req, res) => {
  const { titre, description, fichier, technologies, etudiant, encadrant } = req.body;

  if (!titre || !description || !etudiant) {
    return res.status(400).json({
      message: "titre, description et etudiant sont obligatoires",
    });
  }

  const project = new Project({
    titre,
    description,
    fichier,
    technologies,
    etudiant,
    encadrant,
  });

  const result = await project.save();
  res.status(201).json(result);
});

/**
 * @desc Update project
 * @route PUT /api/projects/:id
 * @access Private
 */
const updateProject = asyncHandler(async (req, res) => {
  const updatedProject = await Project.findByIdAndUpdate(
    req.params.id,
    {
      titre: req.body.titre,
      description: req.body.description,
      statut: req.body.statut,
      fichier: req.body.fichier,
      technologies: req.body.technologies,
      dateValidation: req.body.dateValidation,
      noteFinale: req.body.noteFinale,
      encadrant: req.body.encadrant,
    },
    { new: true, runValidators: true }
  );

  if (!updatedProject) {
    return res.status(404).json({ message: "Projet introuvable" });
  }

  res.status(200).json(updatedProject);
});

/**
 * @desc Delete project
 * @route DELETE /api/projects/:id
 * @access Private
 */
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Projet introuvable" });
  }

  await Project.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: "Projet supprimé avec succès" });
});

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  validateProject,
};
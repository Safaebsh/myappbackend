const asynchandler = require("express-async-handler");
const Project = require("../models/Project");

/**
 * @desc get all projects
 * @route /api/projects
 * @method GET
 * @access public
 */
const getAllProjects = asynchandler(async (req, res) => {

    const { statut } = req.query;

    let projects;

    if (statut) {
        projects = await Project.find({ statut })
            .populate("etudiant", ["_id", "name", "email"])
            .populate("enseignant", ["_id", "name", "email"]);
    } else {
        projects = await Project.find()
            .populate("etudiant", ["_id", "name", "email"])
            .populate("enseignant", ["_id", "name", "email"]);
    }

    res.status(200).json(projects);
});


/**
 * @desc get project by id
 * @route /api/projects/:id
 * @method GET
 * @access public
 */
const getProjectById = asynchandler(async (req, res) => {

    const project = await Project.findById(req.params.id)
        .populate("etudiant", ["_id", "name", "email"])
        .populate("enseignant", ["_id", "name", "email"]);

    if (project) {
        res.status(200).json(project);
    } else {
        res.status(404).json({ message: "Project not found" });
    }
});


/**
 * @desc create new project
 * @route /api/projects
 * @method POST
 * @access private (student)
 */
const createProject = asynchandler(async (req, res) => {

    const project = new Project({
        titre: req.body.titre,
        description: req.body.description,
        fichier: req.body.fichier,
        technologies: req.body.technologies,
        etudiant: req.body.etudiant,
        enseignant: req.body.enseignant,
    });

    const result = await project.save();
    res.status(201).json(result);
});


/**
 * @desc update project
 * @route /api/projects/:id
 * @method PUT
 * @access private (admin / enseignant)
 */
const updateProject = asynchandler(async (req, res) => {

    const updatedProject = await Project.findByIdAndUpdate(
        req.params.id,
        {
            $set: {
                titre: req.body.titre,
                description: req.body.description,
                statut: req.body.statut,
                fichier: req.body.fichier,
                technologies: req.body.technologies,
                dateValidation: req.body.dateValidation,
                noteFinale: req.body.noteFinale,
                enseignant: req.body.enseignant,
            }
        },
        { new: true }
    );

    res.status(200).json(updatedProject);
});


/**
 * @desc delete project
 * @route /api/projects/:id
 * @method DELETE
 * @access private (admin)
 */
const deleteProject = asynchandler(async (req, res) => {

    const project = await Project.findById(req.params.id);

    if (project) {
        await Project.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Project has been deleted" });
    } else {
        res.status(404).json({ message: "Project not found" });
    }
});


module.exports = {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
};
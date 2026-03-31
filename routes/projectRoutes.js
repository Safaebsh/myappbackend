const express = require("express");
const router = express.Router();

const {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
} = require("../controllers/projectController");

/**
 * @route /api/projects
 */

// GET all projects
router.get("/", getAllProjects);

// POST create new project
router.post("/", createProject);


/**
 * @route /api/projects/:id
 */

// GET project by ID
router.get("/:id", getProjectById);

// PUT update project
router.put("/:id", updateProject);

// DELETE project
router.delete("/:id", deleteProject);

module.exports = router;
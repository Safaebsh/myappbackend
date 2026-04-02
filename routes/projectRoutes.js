const express = require("express");
const router = express.Router();

const {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  validateProject,
} = require("../controllers/projectController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", getAllProjects);
router.get("/:id", getProjectById);

router.post("/", authMiddleware, roleMiddleware("etudiant"), createProject);
router.put("/:id", authMiddleware, updateProject);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteProject);

router.put(
  "/:id/validate",
  authMiddleware,
  roleMiddleware("enseignant", "admin"),
  validateProject
);

module.exports = router;
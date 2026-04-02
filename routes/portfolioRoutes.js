const express = require("express");
const router = express.Router();

const {
  createPortfolio,
  getAllPortfolios,
  getPortfolioById,
  updatePortfolio,
  deletePortfolio
} = require("../controllers/portfolioController");

router.get("/", getAllPortfolios);
router.post("/", createPortfolio);
router.get("/:id", getPortfolioById);
router.put("/:id", updatePortfolio);
router.delete("/:id", deletePortfolio);

module.exports = router;
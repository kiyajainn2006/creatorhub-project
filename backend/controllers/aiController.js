const generateCaption = require("../utils/generateCaption");
const generateEmail = require("../utils/generateEmail");
const generatePortfolioPDF = require("../utils/generatePortfolioPDF");
const { User } = require("../models");

// POST /api/ai/caption  { cafeName, outfit, mood }
exports.caption = async (req, res) => {
  try {
    const result = await generateCaption(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/ai/brand-email  { brandName, campaign, rate }
exports.brandEmail = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    const email = await generateEmail({ ...req.body, creatorName: user.name });
    res.json({ email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/ai/portfolio-pdf
exports.portfolioPdf = async (req, res) => {
  const user = await User.findByPk(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  generatePortfolioPDF(user, res);
};

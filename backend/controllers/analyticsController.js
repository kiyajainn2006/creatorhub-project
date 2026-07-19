const { Analytics, Campaign, Brand } = require("../models");
const { Op } = require("sequelize");

// GET /api/analytics  -> monthly trend for the logged-in creator
exports.getMyAnalytics = async (req, res) => {
  const rows = await Analytics.findAll({ where: { userId: req.user.id }, order: [["createdAt", "ASC"]] });
  res.json(rows);
};

// GET /api/analytics/income-by-brand
exports.getIncomeByBrand = async (req, res) => {
  const campaigns = await Campaign.findAll({
    where: { creatorId: req.user.id, paymentStatus: "Paid" },
    include: [{ model: Brand, attributes: ["companyName"] }],
  });
  const grouped = {};
  campaigns.forEach((c) => {
    const name = c.Brand ? c.Brand.companyName : "Unknown";
    grouped[name] = (grouped[name] || 0) + (c.rate || 0);
  });
  res.json(grouped);
};

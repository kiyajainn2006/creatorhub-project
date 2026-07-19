const { Op } = require("sequelize");
const { User, Campaign } = require("../models");

// GET /api/brands/search?city=Jaipur&niche=Fashion&minFollowers=10000
exports.searchInfluencers = async (req, res) => {
  const { city, niche, minFollowers } = req.query;
  const where = {};
  if (city) where.city = city;
  if (niche) where.niche = niche;
  if (minFollowers) where.followers = { [Op.gte]: Number(minFollowers) };

  const creators = await User.findAll({
    where: { role: "creator", ...where },
    attributes: { exclude: ["password", "email"] },
  });
  res.json(creators);
};

// POST /api/brands/collaborations  { creatorId, title, rate, deadline }
exports.sendCollabRequest = async (req, res) => {
  const { creatorId, title, rate, deadline } = req.body;
  const campaign = await Campaign.create({
    title,
    brandId: req.user.id,
    creatorId,
    rate,
    deadline,
    status: "Pending",
  });
  res.status(201).json(campaign);
};

const { Outfit, Wishlist } = require("../models");

// GET /api/outfits?season=Summer&brand=Zara
exports.listOutfits = async (req, res) => {
  const { season, brand, occasion } = req.query;
  const where = {};
  if (season) where.season = season;
  if (brand) where.brand = brand;
  if (occasion) where.occasion = occasion;
  const outfits = await Outfit.findAll({ where, order: [["createdAt", "DESC"]] });
  res.json(outfits);
};

// POST /api/outfits  { imageUrl, occasion, season, brand, price }
exports.addOutfit = async (req, res) => {
  const outfit = await Outfit.create({ ...req.body, userId: req.user.id });
  res.status(201).json(outfit);
};

// POST /api/outfits/:id/like
exports.likeOutfit = async (req, res) => {
  const outfit = await Outfit.findByPk(req.params.id);
  if (!outfit) return res.status(404).json({ message: "Outfit not found" });
  outfit.likes += 1;
  await outfit.save();
  res.json(outfit);
};

// POST /api/outfits/:id/wishlist
exports.addToWishlist = async (req, res) => {
  const item = await Wishlist.create({ userId: req.user.id, outfitId: req.params.id });
  res.status(201).json(item);
};

// GET /api/outfits/wishlist
exports.getWishlist = async (req, res) => {
  const items = await Wishlist.findAll({ where: { userId: req.user.id }, include: [Outfit] });
  res.json(items);
};

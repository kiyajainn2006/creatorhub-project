const { Op } = require("sequelize");
const { Cafe, Review } = require("../models");

// GET /api/cafes?city=Jaipur&petFriendly=true&budget=Luxury&wifi=true
exports.listCafes = async (req, res) => {
  const { city, petFriendly, wifi, budget, outdoor, rooftop } = req.query;
  const where = {};
  if (city) where.city = city;
  if (petFriendly !== undefined) where.petFriendly = petFriendly === "true";
  if (wifi !== undefined) where.wifi = wifi === "true";
  if (budget) where.budget = budget;
  if (outdoor !== undefined) where.outdoor = outdoor === "true";
  if (rooftop !== undefined) where.rooftop = rooftop === "true";

  const cafes = await Cafe.findAll({ where, include: [Review] });
  res.json(cafes);
};

// POST /api/cafes
exports.addCafe = async (req, res) => {
  const cafe = await Cafe.create({ ...req.body, addedBy: req.user.id });
  res.status(201).json(cafe);
};

// POST /api/cafes/:id/reviews  { ambienceRating, foodRating, aestheticRating, comment, images }
exports.addReview = async (req, res) => {
  const review = await Review.create({
    ...req.body,
    cafeId: req.params.id,
    userId: req.user.id,
  });
  res.status(201).json(review);
};

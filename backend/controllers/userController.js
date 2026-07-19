const { User } = require("../models");

// GET /api/users/me
exports.getMyProfile = async (req, res) => {
  const user = await User.findByPk(req.user.id, { attributes: { exclude: ["password"] } });
  if (!user) return res.status(404).json({ message: "Profile not found" });
  res.json(user);
};

// PUT /api/users/me
exports.updateMyProfile = async (req, res) => {
  const allowed = ["name", "bio", "niche", "profileImage", "instagramHandle", "city", "followers", "avgViews", "engagementRate"];
  const updates = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  });
  await User.update(updates, { where: { id: req.user.id } });
  const updated = await User.findByPk(req.user.id, { attributes: { exclude: ["password"] } });
  res.json(updated);
};

// GET /api/users/:id  (public portfolio view)
exports.getPublicProfile = async (req, res) => {
  const user = await User.findByPk(req.params.id, { attributes: { exclude: ["password", "email"] } });
  if (!user) return res.status(404).json({ message: "Creator not found" });
  res.json(user);
};

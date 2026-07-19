const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, Brand } = require("../models");

function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

// POST /api/auth/signup  { name, email, password, role, niche }
exports.signup = async (req, res) => {
  try {
    const { name, email, password, role, niche, city, companyName } = req.body;
    const hashed = await bcrypt.hash(password, 10);

    if (role === "brand") {
      const existing = await Brand.findOne({ where: { email } });
      if (existing) return res.status(400).json({ message: "Brand already registered" });
      const brand = await Brand.create({ companyName, email, password: hashed, city });
      const token = signToken({ id: brand.id, role: "brand" });
      return res.status(201).json({ token, user: { id: brand.id, role: "brand", companyName } });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: "User already registered" });
    const user = await User.create({ name, email, password: hashed, role: role || "creator", niche, city });
    const token = signToken({ id: user.id, role: user.role });
    res.status(201).json({ token, user: { id: user.id, name, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login { email, password, role }
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const Model = role === "brand" ? Brand : User;
    const record = await Model.findOne({ where: { email } });
    if (!record) return res.status(404).json({ message: "Account not found" });

    const match = await bcrypt.compare(password, record.password);
    if (!match) return res.status(401).json({ message: "Incorrect password" });

    const token = signToken({ id: record.id, role: role === "brand" ? "brand" : record.role });
    res.json({ token, user: record });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

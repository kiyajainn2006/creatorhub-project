const { User, Brand, Campaign, Payment } = require("../models");

exports.getStats = async (req, res) => {
  const [users, brands, campaigns] = await Promise.all([
    User.count(),
    Brand.count(),
    Campaign.count(),
  ]);
  res.json({ users, brands, campaigns });
};

exports.listUsers = async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ["password"] } });
  res.json(users);
};

exports.listBrands = async (req, res) => {
  const brands = await Brand.findAll({ attributes: { exclude: ["password"] } });
  res.json(brands);
};

exports.listPayments = async (req, res) => {
  const payments = await Payment.findAll({ include: [Campaign] });
  res.json(payments);
};

exports.deleteUser = async (req, res) => {
  await User.destroy({ where: { id: req.params.id } });
  res.json({ message: "User removed" });
};

const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Outfit = sequelize.define("Outfit", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  imageUrl: { type: DataTypes.STRING, allowNull: false },
  occasion: { type: DataTypes.STRING, allowNull: true },
  season: { type: DataTypes.ENUM("Summer", "Winter", "Monsoon", "Spring", "All Season"), allowNull: true },
  brand: { type: DataTypes.STRING, allowNull: true },
  price: { type: DataTypes.FLOAT, allowNull: true },
  likes: { type: DataTypes.INTEGER, defaultValue: 0 },
});

module.exports = Outfit;

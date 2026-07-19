const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Cafe = sequelize.define("Cafe", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  city: { type: DataTypes.STRING, allowNull: false },
  addedBy: { type: DataTypes.INTEGER, allowNull: true },
  lat: { type: DataTypes.FLOAT, allowNull: true },
  lng: { type: DataTypes.FLOAT, allowNull: true },
  petFriendly: { type: DataTypes.BOOLEAN, defaultValue: false },
  wifi: { type: DataTypes.BOOLEAN, defaultValue: false },
  budget: { type: DataTypes.ENUM("Budget", "Mid", "Luxury"), defaultValue: "Mid" },
  outdoor: { type: DataTypes.BOOLEAN, defaultValue: false },
  rooftop: { type: DataTypes.BOOLEAN, defaultValue: false },
  images: { type: DataTypes.JSON, defaultValue: [] },
});

module.exports = Cafe;

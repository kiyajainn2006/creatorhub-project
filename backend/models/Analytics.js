const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Analytics = sequelize.define("Analytics", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  month: { type: DataTypes.STRING, allowNull: false },
  followersGrowth: { type: DataTypes.INTEGER, defaultValue: 0 },
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
  reach: { type: DataTypes.INTEGER, defaultValue: 0 },
  engagement: { type: DataTypes.FLOAT, defaultValue: 0 },
  income: { type: DataTypes.FLOAT, defaultValue: 0 },
});

module.exports = Analytics;

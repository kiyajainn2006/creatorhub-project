const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("creator", "brand", "admin"), defaultValue: "creator" },
  niche: { type: DataTypes.ENUM("Fashion", "Food", "Travel", "Beauty", "Lifestyle"), allowNull: true },
  bio: { type: DataTypes.TEXT, allowNull: true },
  profileImage: { type: DataTypes.STRING, allowNull: true },
  instagramHandle: { type: DataTypes.STRING, allowNull: true },
  city: { type: DataTypes.STRING, allowNull: true },
  followers: { type: DataTypes.INTEGER, defaultValue: 0 },
  avgViews: { type: DataTypes.INTEGER, defaultValue: 0 },
  engagementRate: { type: DataTypes.FLOAT, defaultValue: 0 },
});

module.exports = User;

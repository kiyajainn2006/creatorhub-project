const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Post = sequelize.define("Post", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  caption: { type: DataTypes.TEXT, allowNull: true },
  hashtags: { type: DataTypes.STRING, allowNull: true },
  imageUrl: { type: DataTypes.STRING, allowNull: true },
  bestPostingTime: { type: DataTypes.STRING, allowNull: true },
});

module.exports = Post;

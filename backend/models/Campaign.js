const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Campaign = sequelize.define("Campaign", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  brandId: { type: DataTypes.INTEGER, allowNull: false },
  creatorId: { type: DataTypes.INTEGER, allowNull: true },
  status: { type: DataTypes.ENUM("Pending", "Accepted", "Rejected", "Completed"), defaultValue: "Pending" },
  rate: { type: DataTypes.FLOAT, allowNull: true },
  deliverableUrl: { type: DataTypes.STRING, allowNull: true },
  shootDate: { type: DataTypes.DATE, allowNull: true },
  postingDate: { type: DataTypes.DATE, allowNull: true },
  deadline: { type: DataTypes.DATE, allowNull: true },
  paymentStatus: { type: DataTypes.ENUM("Unpaid", "Paid"), defaultValue: "Unpaid" },
});

module.exports = Campaign;

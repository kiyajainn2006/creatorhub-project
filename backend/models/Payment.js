const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Payment = sequelize.define("Payment", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  campaignId: { type: DataTypes.INTEGER, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.ENUM("Pending", "Paid", "Failed"), defaultValue: "Pending" },
  paidOn: { type: DataTypes.DATE, allowNull: true },
});

module.exports = Payment;

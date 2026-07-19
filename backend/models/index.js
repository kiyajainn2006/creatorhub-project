const sequelize = require("../config/db");
const User = require("./User");
const Brand = require("./Brand");
const Campaign = require("./Campaign");
const Cafe = require("./Cafe");
const Review = require("./Review");
const Outfit = require("./Outfit");
const Wishlist = require("./Wishlist");
const Post = require("./Post");
const Analytics = require("./Analytics");
const Payment = require("./Payment");
const Message = require("./Message");

// Associations
Brand.hasMany(Campaign, { foreignKey: "brandId" });
Campaign.belongsTo(Brand, { foreignKey: "brandId" });

User.hasMany(Campaign, { foreignKey: "creatorId" });
Campaign.belongsTo(User, { foreignKey: "creatorId" });

Campaign.hasOne(Payment, { foreignKey: "campaignId" });
Payment.belongsTo(Campaign, { foreignKey: "campaignId" });

Cafe.hasMany(Review, { foreignKey: "cafeId" });
Review.belongsTo(Cafe, { foreignKey: "cafeId" });

User.hasMany(Review, { foreignKey: "userId" });
User.hasMany(Cafe, { foreignKey: "addedBy" });

User.hasMany(Outfit, { foreignKey: "userId" });
Outfit.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Wishlist, { foreignKey: "userId" });
Outfit.hasMany(Wishlist, { foreignKey: "outfitId" });

User.hasMany(Post, { foreignKey: "userId" });
User.hasMany(Analytics, { foreignKey: "userId" });

module.exports = {
  sequelize,
  User,
  Brand,
  Campaign,
  Cafe,
  Review,
  Outfit,
  Wishlist,
  Post,
  Analytics,
  Payment,
  Message,
};

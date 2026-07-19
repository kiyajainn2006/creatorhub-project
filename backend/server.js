const express = require("express");
const cors = require("cors");
require("dotenv").config();

const ensureDatabase = require("./config/ensureDatabase");
const { sequelize } = require("./models");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const brandRoutes = require("./routes/brandRoutes");
const campaignRoutes = require("./routes/campaignRoutes");
const cafeRoutes = require("./routes/cafeRoutes");
const outfitRoutes = require("./routes/outfitRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const aiRoutes = require("./routes/aiRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "CreatorHub API is running" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/cafes", cafeRoutes);
app.use("/api/outfits", outfitRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/admin", adminRoutes);

// Central error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
});

const PORT = process.env.PORT || 5000;

ensureDatabase()
  .then(() => sequelize.sync()) // use { alter: true } while iterating on the schema
  .then(() => {
    app.listen(PORT, () => console.log(`CreatorHub API listening on port ${PORT}`));
  })
  .catch((err) => console.error("DB connection failed:", err.message));

const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { getMyAnalytics, getIncomeByBrand } = require("../controllers/analyticsController");

router.get("/", protect, getMyAnalytics);
router.get("/income-by-brand", protect, getIncomeByBrand);

module.exports = router;

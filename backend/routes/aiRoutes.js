const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { caption, brandEmail, portfolioPdf } = require("../controllers/aiController");

router.post("/caption", protect, caption);
router.post("/brand-email", protect, brandEmail);
router.get("/portfolio-pdf", protect, portfolioPdf);

module.exports = router;

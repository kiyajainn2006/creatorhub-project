const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { listCafes, addCafe, addReview } = require("../controllers/cafeController");

router.get("/", listCafes);
router.post("/", protect, addCafe);
router.post("/:id/reviews", protect, addReview);

module.exports = router;

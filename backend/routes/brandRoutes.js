const router = require("express").Router();
const { protect, requireRole } = require("../middleware/auth");
const { searchInfluencers, sendCollabRequest } = require("../controllers/brandController");

router.get("/search", protect, requireRole("brand"), searchInfluencers);
router.post("/collaborations", protect, requireRole("brand"), sendCollabRequest);

module.exports = router;

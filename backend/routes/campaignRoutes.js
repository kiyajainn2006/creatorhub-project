const router = require("express").Router();
const { protect } = require("../middleware/auth");
const {
  listMyCampaigns, updateStatus, uploadDeliverable, getCalendar,
} = require("../controllers/campaignController");

router.get("/", protect, listMyCampaigns);
router.get("/calendar", protect, getCalendar);
router.put("/:id/status", protect, updateStatus);
router.put("/:id/deliverable", protect, uploadDeliverable);

module.exports = router;

const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { getMyProfile, updateMyProfile, getPublicProfile } = require("../controllers/userController");

router.get("/me", protect, getMyProfile);
router.put("/me", protect, updateMyProfile);
router.get("/:id", getPublicProfile);

module.exports = router;

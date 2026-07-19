const router = require("express").Router();
const { protect } = require("../middleware/auth");
const {
  listOutfits, addOutfit, likeOutfit, addToWishlist, getWishlist,
} = require("../controllers/outfitController");

router.get("/", listOutfits);
router.get("/wishlist", protect, getWishlist);
router.post("/", protect, addOutfit);
router.post("/:id/like", protect, likeOutfit);
router.post("/:id/wishlist", protect, addToWishlist);

module.exports = router;

const router = require("express").Router();
const { protect, requireRole } = require("../middleware/auth");
const {
  getStats, listUsers, listBrands, listPayments, deleteUser,
} = require("../controllers/adminController");

router.use(protect, requireRole("admin"));
router.get("/stats", getStats);
router.get("/users", listUsers);
router.get("/brands", listBrands);
router.get("/payments", listPayments);
router.delete("/users/:id", deleteUser);

module.exports = router;

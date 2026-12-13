
const express = require("express");
const router = express.Router();

const {
  getAdminStats,
  getAllUsers,
  updateUserRole,
  deleteUser,
} = require("../controllers/adminController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// All routes require Admin access
router.use(protect, authorize("admin"));

// Dashboard statistics
router.get("/stats", getAdminStats);

// Get all users
router.get("/users", getAllUsers);

// Update user role
router.patch("/users/:id/role", updateUserRole);

// Delete user
router.delete("/users/:id", deleteUser);

module.exports = router;

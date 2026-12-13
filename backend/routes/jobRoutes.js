
const express = require("express");
const router = express.Router();

const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  saveJob,
  unsaveJob,
  getSavedJobs,
} = require("../controllers/jobController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Public routes
router.get("/", getJobs);

// Protected routes
router.get("/saved/all", protect, authorize("jobseeker"), getSavedJobs);

router.get("/:id", getJobById);

// Recruiter and Admin routes
router.post(
  "/",
  protect,
  authorize("recruiter", "admin"),
  createJob
);

router.put(
  "/:id",
  protect,
  authorize("recruiter", "admin"),
  updateJob
);

router.delete(
  "/:id",
  protect,
  authorize("recruiter", "admin"),
  deleteJob
);

// Save and unsave jobs
router.post("/:id/save", protect, authorize("jobseeker"), saveJob);

router.delete("/:id/save", protect, authorize("jobseeker"), unsaveJob);

module.exports = router;

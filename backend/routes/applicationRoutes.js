
const express = require("express");
const router = express.Router();

const {
  applyJob,
  getMyApplications,
  getRecruiterApplications,
  getJobApplicants,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const { protect, authorize } = require("../middleware/authMiddleware");

// IMPORTANT: Destructure upload correctly
const { upload } = require("../middleware/uploadMiddleware");

// Jobseeker applies for a job
router.post(
  "/",
  protect,
  authorize("jobseeker"),
  upload.single("resume"),
  applyJob
);

// Jobseeker gets their applications
router.get(
  "/my",
  protect,
  authorize("jobseeker"),
  getMyApplications
);

// Recruiter gets all their applications
router.get(
  "/recruiter",
  protect,
  authorize("recruiter", "admin"),
  getRecruiterApplications
);

// Recruiter gets applicants for a particular job
router.get(
  "/job/:jobId",
  protect,
  authorize("recruiter", "admin"),
  getJobApplicants
);

// Recruiter updates application status
router.patch(
  "/:id/status",
  protect,
  authorize("recruiter", "admin"),
  updateApplicationStatus
);

module.exports = router;

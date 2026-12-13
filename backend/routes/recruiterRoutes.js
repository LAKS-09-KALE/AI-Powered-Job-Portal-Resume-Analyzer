
const express = require("express");
const router = express.Router();

const {
  getRecruiterJobs,
} = require("../controllers/jobController");

const {
  getJobApplicants,
  getRecruiterApplications,
} = require("../controllers/applicationController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Recruiter and Admin access
router.use(protect, authorize("recruiter", "admin"));

// Get recruiter's jobs
router.get("/jobs", getRecruiterJobs);

// Get applicants for a particular job
router.get("/jobs/:jobId/applicants", getJobApplicants);

// Get recruiter's applications
router.get("/applications", getRecruiterApplications);

module.exports = router;

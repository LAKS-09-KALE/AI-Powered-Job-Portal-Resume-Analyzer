
const express = require("express");
const router = express.Router();

const {
  analyzeResume,
  getResumeHistory,
  getResumeAnalysisById,
  deleteResumeAnalysis,
} = require("../controllers/resumeController");

const { protect } = require("../middleware/authMiddleware");
const { upload } = require("../middleware/uploadMiddleware");

// All resume routes require login
router.use(protect);

// Upload and analyze resume
router.post(
  "/analyze",
  upload.single("resume"),
  analyzeResume
);

// Get resume analysis history
router.get(
  "/history",
  getResumeHistory
);

// Get one resume analysis
router.get(
  "/history/:id",
  getResumeAnalysisById
);

// Delete resume analysis
router.delete(
  "/history/:id",
  deleteResumeAnalysis
);

module.exports = router;

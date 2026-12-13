
const express = require("express");
const router = express.Router();

const {
  getExternalJobs,
} = require("../controllers/externalJobController");

// Public route: Fetch external jobs
router.get("/", getExternalJobs);

module.exports = router;

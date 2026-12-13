
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

const Application = require("../models/Application");
const Job = require("../models/Job");

const { extractTextFromResume } = require("../services/resumeParser");
const { analyzeResumeWithAi } = require("../services/aiService");

const UPLOADS_DIR = path.resolve(__dirname, "../uploads");

const deleteUploadedFile = async (filePath) => {
  if (!filePath) return;

  try {
    await fs.promises.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("File cleanup error:", error.message);
    }
  }
};

const getProfileResumePath = (resumeUrl) => {
  if (!resumeUrl || typeof resumeUrl !== "string") return null;

  const filename = path.basename(resumeUrl);
  if (!filename || filename === "." || filename === "..") return null;

  const filePath = path.resolve(UPLOADS_DIR, filename);

  if (!filePath.startsWith(UPLOADS_DIR + path.sep)) {
    return null;
  }

  return filePath;
};

// APPLY FOR A JOB
// POST /api/applications
const applyJob = async (req, res, next) => {
  let uploadedFilePath = null;
  let applicationCreated = false;

  try {
    if (!mongoose.Types.ObjectId.isValid(req.body.jobId)) {
      return res.status(400).json({
        success: false,
        message: "Valid job ID is required.",
      });
    }

    const coverLetter =
      typeof req.body.coverLetter === "string"
        ? req.body.coverLetter.trim()
        : "";

    if (coverLetter.length > 5000) {
      return res.status(400).json({
        success: false,
        message: "Cover letter cannot exceed 5000 characters.",
      });
    }

    const job = await Job.findOne({
      _id: req.body.jobId,
      status: "active",
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or no longer accepting applications.",
      });
    }

    const existingApplication = await Application.findOne({
      job: job._id,
      applicant: req.user._id,
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "You have already applied for this job.",
      });
    }

    let resumePath;
    let resumeUrl;
    let resumeOriginalName;

    // Use newly uploaded PDF
    if (req.file) {
      if (req.file.mimetype !== "application/pdf") {
        await deleteUploadedFile(req.file.path);

        return res.status(400).json({
          success: false,
          message: "Only PDF resumes are allowed.",
        });
      }

      uploadedFilePath = req.file.path;
      resumePath = req.file.path;
      resumeUrl = `/uploads/${req.file.filename}`;
      resumeOriginalName = req.file.originalname;
    } else {
      // Use resume already saved in user profile
      resumePath = getProfileResumePath(req.user.resumeUrl);

      if (!resumePath || !fs.existsSync(resumePath)) {
        return res.status(400).json({
          success: false,
          message: "Please upload a resume or add one to your profile.",
        });
      }

      resumeUrl = req.user.resumeUrl;
      resumeOriginalName =
        req.user.resumeOriginalName || path.basename(resumePath);
    }

    // Extract resume text
    const resumeText = await extractTextFromResume(
      resumePath,
      "application/pdf"
    );

    // Calculate ATS and job matching scores
    const analysis = await analyzeResumeWithAi(
      resumeText,
      job.description,
      job.title
    );

    if (
      !analysis ||
      typeof analysis.overallScore !== "number" ||
      typeof analysis.jobCompatibilityScore !== "number"
    ) {
      throw new Error("Resume analysis returned invalid scores.");
    }

    // Create application
    const application = await Application.create({
      job: job._id,
      applicant: req.user._id,
      recruiter: job.recruiter,
      resumeUrl,
      resumeOriginalName,
      coverLetter,
      atsScore: analysis.overallScore,
      matchScore: analysis.jobCompatibilityScore,
    });

    applicationCreated = true;

    // Update application count
    await Job.updateOne(
      { _id: job._id },
      { $inc: { applicationsCount: 1 } }
    );

    const populatedApplication = await Application.findById(
      application._id
    )
      .populate("job", "title company location")
      .populate("applicant", "name email");

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      application: populatedApplication,
      scores: {
        atsScore: analysis.overallScore,
        matchScore: analysis.jobCompatibilityScore,
      },
    });
  } catch (error) {
    if (uploadedFilePath && !applicationCreated) {
      await deleteUploadedFile(uploadedFilePath);
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already applied for this job.",
      });
    }

    next(error);
  }
};

// GET MY APPLICATIONS
// GET /api/applications/my
const getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({
      applicant: req.user._id,
    })
      .populate("job", "title company location workplaceType jobType status")
      .populate("recruiter", "name companyName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// GET RECRUITER APPLICATIONS
// GET /api/applications/recruiter
const getRecruiterApplications = async (req, res, next) => {
  try {
    const filter =
      req.user.role === "admin"
        ? {}
        : { recruiter: req.user._id };

    const applications = await Application.find(filter)
      .populate("job", "title company location")
      .populate("applicant", "name email phone skills")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// GET APPLICANTS FOR A JOB
// GET /api/applications/job/:jobId
const getJobApplicants = async (req, res, next) => {
  try {
    const { jobId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    const isOwner =
      job.recruiter.toString() === req.user._id.toString();

    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({
        success: false,
        message: "You cannot view applicants for this job.",
      });
    }

    const applications = await Application.find({ job: jobId })
      .populate("applicant", "name email phone skills education")
      .populate("job", "title company")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE APPLICATION STATUS
// PATCH /api/applications/:id/status
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID.",
      });
    }

    const allowedStatuses = [
      "pending",
      "reviewing",
      "shortlisted",
      "interview",
      "rejected",
      "accepted",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status.",
      });
    }

    if (notes !== undefined && typeof notes !== "string") {
      return res.status(400).json({
        success: false,
        message: "Notes must be text.",
      });
    }

    if (typeof notes === "string" && notes.length > 3000) {
      return res.status(400).json({
        success: false,
        message: "Notes cannot exceed 3000 characters.",
      });
    }

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    const isOwner =
      application.recruiter.toString() === req.user._id.toString();

    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this application.",
      });
    }

    application.status = status;

    if (notes !== undefined) {
      application.notes = notes.trim();
    }

    await application.save();

    res.status(200).json({
      success: true,
      message: "Application status updated successfully.",
      application,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  applyJob,
  getMyApplications,
  getRecruiterApplications,
  getJobApplicants,
  updateApplicationStatus,
};

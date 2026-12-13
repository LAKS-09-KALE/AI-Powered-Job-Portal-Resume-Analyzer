
const fs = require("fs");
const ResumeAnalysis = require("../models/ResumeAnalysis");
const { extractTextFromResume } = require("../services/resumeParser");
const { analyzeResumeWithAi } = require("../services/aiService");

// Delete uploaded file if analysis fails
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

// Analyze Resume
// POST /api/resume/analyze
const analyzeResume = async (req, res, next) => {
  let analysisSaved = false;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF resume.",
      });
    }

    const { jobDescription = "", targetJobTitle = "" } = req.body;

    if (
      typeof jobDescription !== "string" ||
      typeof targetJobTitle !== "string"
    ) {
      await deleteUploadedFile(req.file.path);

      return res.status(400).json({
        success: false,
        message: "Invalid job description or job title.",
      });
    }

    if (jobDescription.length > 10000 || targetJobTitle.length > 150) {
      await deleteUploadedFile(req.file.path);

      return res.status(400).json({
        success: false,
        message: "Job description or title is too long.",
      });
    }

    const resumeText = await extractTextFromResume(
      req.file.path,
      req.file.mimetype
    );

    const analysis = await analyzeResumeWithAi(
      resumeText,
      jobDescription.trim(),
      targetJobTitle.trim()
    );

    if (
      !analysis ||
      typeof analysis.overallScore !== "number" ||
      !analysis.skills
    ) {
      throw new Error("Resume analysis returned invalid data.");
    }

    const technicalSkills = Array.isArray(analysis.skills.technical)
      ? analysis.skills.technical
      : [];

    const softSkills = Array.isArray(analysis.skills.soft)
      ? analysis.skills.soft
      : [];

    const savedAnalysis = await ResumeAnalysis.create({
      user: req.user._id,
      fileName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      overallScore: analysis.overallScore,
      sectionScores: analysis.sectionScores || {},
      skills: {
        technical: technicalSkills,
        soft: softSkills,
      },
      missingSkills: analysis.missingSkills || [],
      matchedSkills: analysis.matchedSkills || [],
      strengths: analysis.strengths || [],
      weaknesses: analysis.weaknesses || [],
      suggestions: analysis.suggestions || [],
      targetJobTitle: targetJobTitle.trim(),
      targetJobDescription: jobDescription.trim(),
      jobCompatibilityScore: analysis.jobCompatibilityScore || 0,
      wordCount: analysis.wordCount || 0,
      isAiGenerated: Boolean(analysis.isAiGenerated),
    });

    analysisSaved = true;

    return res.status(201).json({
      success: true,
      message: "Resume analyzed successfully.",
      analysis: savedAnalysis,
      extractedSkillsCount: technicalSkills.length + softSkills.length,
      notice: analysis.notice || "Analysis completed.",
    });
  } catch (error) {
    if (req.file && !analysisSaved) {
      await deleteUploadedFile(req.file.path);
    }

    next(error);
  }
};

// Get Resume Analysis History
// GET /api/resume/history
const getResumeHistory = async (req, res, next) => {
  try {
    const analyses = await ResumeAnalysis.find({
      user: req.user._id,
    })
      .select("-targetJobDescription")
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    res.status(200).json({
      success: true,
      count: analyses.length,
      analyses,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Resume Analysis
// GET /api/resume/:id
const getResumeAnalysisById = async (req, res, next) => {
  try {
    const filter = { _id: req.params.id };

    if (req.user.role !== "admin") {
      filter.user = req.user._id;
    }

    const analysis = await ResumeAnalysis.findOne(filter);

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: "Resume analysis not found.",
      });
    }

    res.status(200).json({
      success: true,
      analysis,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Resume Analysis
// DELETE /api/resume/:id
const deleteResumeAnalysis = async (req, res, next) => {
  try {
    const filter = { _id: req.params.id };

    if (req.user.role !== "admin") {
      filter.user = req.user._id;
    }

    const analysis = await ResumeAnalysis.findOneAndDelete(filter);

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: "Resume analysis not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume analysis deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  analyzeResume,
  getResumeHistory,
  getResumeAnalysisById,
  deleteResumeAnalysis,
};

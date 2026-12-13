
const mongoose = require("mongoose");

const resumeAnalysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    fileName: {
      type: String,
      required: true,
      trim: true,
    },

    fileUrl: {
      type: String,
      required: true,
      trim: true,
    },

    overallScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    sectionScores: {
      contact: { type: Number, default: 0, min: 0, max: 100 },
      summary: { type: Number, default: 0, min: 0, max: 100 },
      skills: { type: Number, default: 0, min: 0, max: 100 },
      experience: { type: Number, default: 0, min: 0, max: 100 },
      education: { type: Number, default: 0, min: 0, max: 100 },
      formatting: { type: Number, default: 0, min: 0, max: 100 },
    },

    skills: {
      technical: {
        type: [String],
        default: [],
      },
      soft: {
        type: [String],
        default: [],
      },
    },

    missingSkills: {
      type: [String],
      default: [],
    },

    matchedSkills: {
      type: [String],
      default: [],
    },

    strengths: {
      type: [String],
      default: [],
    },

    weaknesses: {
      type: [String],
      default: [],
    },

    suggestions: {
      type: [String],
      default: [],
    },

    targetJobTitle: {
      type: String,
      trim: true,
      default: "",
    },

    targetJobDescription: {
      type: String,
      default: "",
    },

    jobCompatibilityScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    wordCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    isAiGenerated: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

resumeAnalysisSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model(
  "ResumeAnalysis",
  resumeAnalysisSchema
);

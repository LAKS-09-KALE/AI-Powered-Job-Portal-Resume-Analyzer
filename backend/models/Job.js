
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: 150,
    },

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: 150,
    },

    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    location: {
      type: String,
      trim: true,
      default: "Remote",
    },

    workplaceType: {
      type: String,
      enum: ["Remote", "Hybrid", "On-site"],
      default: "On-site",
    },

    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Internship"],
      default: "Full-time",
    },

    experienceLevel: {
      type: String,
      enum: ["Entry", "Mid", "Senior", "Lead", "Executive"],
      default: "Entry",
    },

    salaryMin: {
      type: Number,
      min: 0,
      default: 0,
    },

    salaryMax: {
      type: Number,
      min: 0,
      default: 0,
      validate: {
        validator: function (value) {
          return value === 0 || value >= this.salaryMin;
        },
        message: "Maximum salary must be greater than minimum salary",
      },
    },

    currency: {
      type: String,
      trim: true,
      uppercase: true,
      default: "INR",
    },

    description: {
      type: String,
      required: [true, "Job description is required"],
      trim: true,
    },

    requirements: {
      type: [String],
      default: [],
    },

    skillsRequired: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["active", "closed"],
      default: "active",
    },

    applicationsCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    views: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

jobSchema.index({
  title: "text",
  company: "text",
  description: "text",
});

jobSchema.index({ recruiter: 1, createdAt: -1 });
jobSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model("Job", jobSchema);

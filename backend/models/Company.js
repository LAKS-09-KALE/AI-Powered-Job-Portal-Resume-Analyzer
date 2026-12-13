const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Company name is required"],
      unique: true,
      trim: true
    },
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    logo: {
      type: String,
      default: ""
    },
    website: {
      type: String,
      default: "",
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    industry: {
      type: String,
      default: "Technology",
      trim: true
    },
    location: {
      type: String,
      default: "Global",
      trim: true
    },
    companySize: {
      type: String,
      default: "50-200"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);

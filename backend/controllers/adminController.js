
const mongoose = require("mongoose");

const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const ResumeAnalysis = require("../models/ResumeAnalysis");
const SavedJob = require("../models/SavedJob");

// Admin Dashboard Statistics
const getAdminStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalRecruiters,
      totalJobSeekers,
      totalAdmins,
      totalJobs,
      activeJobs,
      totalApplications,
      totalResumeAnalyses,
      applicationStats,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "recruiter" }),
      User.countDocuments({ role: "jobseeker" }),
      User.countDocuments({ role: "admin" }),
      Job.countDocuments(),
      Job.countDocuments({ status: "active" }),
      Application.countDocuments(),
      ResumeAnalysis.countDocuments(),
      Application.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    const applicationsByStatus = {};
    applicationStats.forEach((item) => {
      applicationsByStatus[item._id] = item.count;
    });

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalRecruiters,
        totalJobSeekers,
        totalAdmins,
        totalJobs,
        activeJobs,
        totalApplications,
        totalResumeAnalyses,
        applicationsByStatus,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get All Users
const getAllUsers = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const filter = {};

    if (req.query.role) {
      const allowedRoles = ["admin", "recruiter", "jobseeker"];

      if (!allowedRoles.includes(req.query.role)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user role",
        });
      }

      filter.role = req.query.role;
    }

    if (req.query.search && typeof req.query.search === "string") {
      const search = req.query.search.trim().slice(0, 100);
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const [users, total] = await Promise.all([
      User.find(filter)
        .select("-password")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      User.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: users.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      users,
    });
  } catch (error) {
    next(error);
  }
};

// Update User Role
const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const allowedRoles = ["admin", "recruiter", "jobseeker"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role",
      });
    }

    if (req.user._id.toString() === id && role !== "admin") {
      return res.status(400).json({
        success: false,
        message: "You cannot remove your own admin role",
      });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User role updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Delete User
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    if (req.user._id.toString() === id) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own admin account",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    await Promise.all([
      Job.deleteMany({ recruiter: id }),
      Application.deleteMany({
        $or: [{ applicant: id }, { recruiter: id }],
      }),
      ResumeAnalysis.deleteMany({ user: id }),
      SavedJob.deleteMany({ user: id }),
      User.findByIdAndDelete(id),
    ]);

    res.status(200).json({
      success: true,
      message: "User and related records deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStats,
  getAllUsers,
  updateUserRole,
  deleteUser,
};

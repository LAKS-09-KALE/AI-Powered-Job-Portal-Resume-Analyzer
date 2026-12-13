
const mongoose = require("mongoose");

const Job = require("../models/Job");
const SavedJob = require("../models/SavedJob");
const Application = require("../models/Application");

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const parseSkills = (skills) => {
  if (Array.isArray(skills)) {
    return skills
      .filter((skill) => typeof skill === "string")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  if (typeof skills === "string") {
    return skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return [];
};

const isOwnerOrAdmin = (job, user) =>
  user.role === "admin" ||
  job.recruiter.toString() === user._id.toString();

// GET ALL JOBS
const getJobs = async (req, res, next) => {
  try {
    const {
      search,
      location,
      workplaceType,
      jobType,
      experienceLevel,
      minSalary,
      skill,
      sort,
      page = 1,
      limit = 10,
    } = req.query;

    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const pageLimit = Math.min(
      100,
      Math.max(1, parseInt(limit, 10) || 10)
    );

    const filter = { status: "active" };

    if (search && typeof search === "string") {
      const keyword = escapeRegex(search.trim().slice(0, 100));

      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { company: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ];
    }

    if (location && typeof location === "string") {
      filter.location = {
        $regex: escapeRegex(location.trim()),
        $options: "i",
      };
    }

    if (workplaceType) filter.workplaceType = workplaceType;
    if (jobType) filter.jobType = jobType;
    if (experienceLevel) filter.experienceLevel = experienceLevel;

    if (minSalary !== undefined) {
      const salary = Number(minSalary);

      if (!Number.isFinite(salary) || salary < 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid minimum salary.",
        });
      }

      filter.salaryMax = { $gte: salary };
    }

    if (skill && typeof skill === "string") {
      filter.skillsRequired = {
        $regex: escapeRegex(skill.trim()),
        $options: "i",
      };
    }

    let sortOption = { createdAt: -1 };

    if (sort === "oldest") sortOption = { createdAt: 1 };
    if (sort === "salary-high") sortOption = { salaryMax: -1 };
    if (sort === "salary-low") sortOption = { salaryMin: 1 };

    const [jobs, total] = await Promise.all([
      Job.find(filter)
        .populate("recruiter", "name companyName")
        .sort(sortOption)
        .skip((currentPage - 1) * pageLimit)
        .limit(pageLimit)
        .lean(),

      Job.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: jobs.length,
      total,
      page: currentPage,
      totalPages: Math.ceil(total / pageLimit),
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE JOB
const getJobById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, status: "active" },
      { $inc: { views: 1 } },
      { new: true }
    ).populate("recruiter", "name companyName companyWebsite");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE JOB
const createJob = async (req, res, next) => {
  try {
    const {
      title,
      company,
      location,
      workplaceType,
      jobType,
      experienceLevel,
      salaryMin,
      salaryMax,
      currency,
      description,
      requirements,
      skillsRequired,
    } = req.body;

    if (
      !title ||
      !company ||
      !description ||
      typeof title !== "string" ||
      typeof company !== "string" ||
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, company and description are required.",
      });
    }

    const min = Number(salaryMin ?? 0);
    const max = Number(salaryMax ?? 0);

    if (
      !Number.isFinite(min) ||
      !Number.isFinite(max) ||
      min < 0 ||
      max < 0 ||
      (max > 0 && max < min)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid salary values.",
      });
    }

    const job = await Job.create({
      title: title.trim(),
      company: company.trim(),
      recruiter: req.user._id,
      location: location || "Remote",
      workplaceType,
      jobType,
      experienceLevel,
      salaryMin: min,
      salaryMax: max,
      currency: currency || "INR",
      description: description.trim(),
      requirements: parseSkills(requirements),
      skillsRequired: parseSkills(skillsRequired),
    });

    res.status(201).json({
      success: true,
      message: "Job created successfully.",
      job,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE JOB
const updateJob = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    if (!isOwnerOrAdmin(job, req.user)) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this job.",
      });
    }

    const allowedFields = [
      "title",
      "company",
      "location",
      "workplaceType",
      "jobType",
      "experienceLevel",
      "salaryMin",
      "salaryMax",
      "currency",
      "description",
      "requirements",
      "skillsRequired",
      "status",
    ];

    for (const field of allowedFields) {
      if (req.body[field] === undefined) continue;

      if (field === "requirements" || field === "skillsRequired") {
        job[field] = parseSkills(req.body[field]);
      } else {
        job[field] = req.body[field];
      }
    }

    if (
      !Number.isFinite(Number(job.salaryMin)) ||
      !Number.isFinite(Number(job.salaryMax)) ||
      job.salaryMin < 0 ||
      job.salaryMax < 0 ||
      (job.salaryMax > 0 && job.salaryMax < job.salaryMin)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid salary values.",
      });
    }

    await job.save();

    res.status(200).json({
      success: true,
      message: "Job updated successfully.",
      job,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE JOB
const deleteJob = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    if (!isOwnerOrAdmin(job, req.user)) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete this job.",
      });
    }

    await Promise.all([
      Application.deleteMany({ job: job._id }),
      SavedJob.deleteMany({ job: job._id }),
    ]);

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: "Job and related records deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

// SAVE JOB
const saveJob = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    const job = await Job.findOne({
      _id: req.params.id,
      status: "active",
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found.",
      });
    }

    const savedJob = await SavedJob.findOneAndUpdate(
      { user: req.user._id, job: job._id },
      { $setOnInsert: { user: req.user._id, job: job._id } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({
      success: true,
      message: "Job saved successfully.",
      savedJob,
    });
  } catch (error) {
    next(error);
  }
};

// UNSAVE JOB
const unsaveJob = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    await SavedJob.findOneAndDelete({
      user: req.user._id,
      job: req.params.id,
    });

    res.status(200).json({
      success: true,
      message: "Job removed from saved jobs.",
    });
  } catch (error) {
    next(error);
  }
};

// GET SAVED JOBS
const getSavedJobs = async (req, res, next) => {
  try {
    const savedJobs = await SavedJob.find({
      user: req.user._id,
    })
      .populate({
        path: "job",
        match: { status: "active" },
        populate: {
          path: "recruiter",
          select: "name companyName",
        },
      })
      .sort({ createdAt: -1 })
      .lean();

    const jobs = savedJobs
      .map((item) => item.job)
      .filter(Boolean);

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

// GET RECRUITER JOBS
const getRecruiterJobs = async (req, res, next) => {
  try {
    const filter =
      req.user.role === "admin"
        ? {}
        : { recruiter: req.user._id };

    const jobs = await Job.find(filter)
      .populate("recruiter", "name companyName")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  saveJob,
  unsaveJob,
  getSavedJobs,
  getRecruiterJobs,
};

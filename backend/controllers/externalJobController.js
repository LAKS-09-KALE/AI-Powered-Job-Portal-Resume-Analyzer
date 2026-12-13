
const { getExternalJobs } = require("../services/externalJobService");

// @desc    Get jobs from external job APIs
// @route   GET /api/external-jobs
// @access  Public

const getExternalJobsController = async (req, res, next) => {
  try {
    let jobs = await getExternalJobs();

    const { search, category, location } = req.query;

    // Search filter
    if (search && typeof search === "string") {
      const keyword = search.trim().toLowerCase();

      jobs = jobs.filter((job) => {
        const title = String(job.title || "").toLowerCase();
        const company = String(job.company || "").toLowerCase();
        const description = String(job.description || "").toLowerCase();
        const tags = Array.isArray(job.tags)
          ? job.tags.join(" ").toLowerCase()
          : "";

        return (
          title.includes(keyword) ||
          company.includes(keyword) ||
          description.includes(keyword) ||
          tags.includes(keyword)
        );
      });
    }

    // Category filter
    if (category && typeof category === "string") {
      const selectedCategory = category.trim().toLowerCase();

      jobs = jobs.filter((job) => {
        const title = String(job.title || "").toLowerCase();
        const tags = Array.isArray(job.tags)
          ? job.tags.join(" ").toLowerCase()
          : "";

        return (
          title.includes(selectedCategory) ||
          tags.includes(selectedCategory)
        );
      });
    }

    // Location filter
    if (location && typeof location === "string") {
      const selectedLocation = location.trim().toLowerCase();

      jobs = jobs.filter((job) =>
        String(job.location || "").toLowerCase().includes(selectedLocation)
      );
    }

    return res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExternalJobs: getExternalJobsController,
};

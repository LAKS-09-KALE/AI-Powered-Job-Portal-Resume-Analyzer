
const axios = require("axios");

const CACHE_DURATION = 15 * 60 * 1000;
const API_TIMEOUT = 10000;

let cachedJobs = [];
let lastFetchTime = 0;

const cleanText = (value) => {
  if (typeof value !== "string") return "";

  return value
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 10000);
};

const normalizeTags = (tags) => {
  if (!Array.isArray(tags)) return [];

  return tags
    .map((tag) => cleanText(String(tag)))
    .filter(Boolean);
};

const createJobId = (source, url) => {
  return `${source}-${Buffer.from(url).toString("base64url").slice(0, 40)}`;
};

const normalizeRemotiveJobs = (jobs) => {
  if (!Array.isArray(jobs)) return [];

  return jobs
    .filter((job) => job && job.title && job.url)
    .map((job) => ({
      id: createJobId("remotive", job.url),
      source: "Remotive",
      title: cleanText(job.title),
      company: cleanText(job.company_name),
      location: cleanText(job.candidate_required_location) || "Remote",
      workplaceType: "Remote",
      jobType: cleanText(job.job_type),
      category: cleanText(job.category),
      description: cleanText(job.description),
      tags: normalizeTags(job.tags),
      salary: cleanText(job.salary),
      url: job.url,
      publishedAt: job.publication_date || null,
    }));
};

const normalizeArbeitnowJobs = (jobs) => {
  if (!Array.isArray(jobs)) return [];

  return jobs
    .filter((job) => job && job.title && job.url)
    .map((job) => ({
      id: createJobId("arbeitnow", job.url),
      source: "Arbeitnow",
      title: cleanText(job.title),
      company: cleanText(job.company_name),
      location: cleanText(job.location) || "Not specified",
      workplaceType: job.remote ? "Remote" : "On-site",
      jobType: "Full-time",
      category: "",
      description: cleanText(job.description),
      tags: normalizeTags(job.tags),
      salary: "",
      url: job.url,
      publishedAt: job.created_at || null,
    }));
};

// Fetch Remotive jobs
const fetchRemotiveJobs = async () => {
  const response = await axios.get(
    "https://remotive.com/api/remote-jobs",
    {
      timeout: API_TIMEOUT,
      params: { limit: 40 },
    }
  );

  return normalizeRemotiveJobs(response.data.jobs);
};

// Fetch Arbeitnow jobs
const fetchArbeitnowJobs = async () => {
  const response = await axios.get(
    "https://www.arbeitnow.com/api/job-board-api",
    {
      timeout: API_TIMEOUT,
    }
  );

  return normalizeArbeitnowJobs(response.data.data);
};

// Get External Jobs
const getExternalJobs = async () => {
  const now = Date.now();

  // Return cached jobs if cache is fresh
  if (
    cachedJobs.length > 0 &&
    now - lastFetchTime < CACHE_DURATION
  ) {
    return cachedJobs;
  }

  // Fetch both APIs
  const results = await Promise.allSettled([
    fetchRemotiveJobs(),
    fetchArbeitnowJobs(),
  ]);

  const freshJobs = results
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value);

  // Remove duplicate URLs
  const uniqueJobs = Array.from(
    new Map(
      freshJobs.map((job) => [job.url, job])
    ).values()
  );

  if (uniqueJobs.length > 0) {
    cachedJobs = uniqueJobs;
    lastFetchTime = Date.now();

    console.log(
      `External jobs updated: ${cachedJobs.length}`
    );

    return cachedJobs;
  }

  // Return stale cache if APIs fail
  if (cachedJobs.length > 0) {
    console.warn("External APIs failed. Returning cached jobs.");
    return cachedJobs;
  }

  console.error("No external jobs could be fetched.");

  return [];
};

module.exports = {
  getExternalJobs,
};


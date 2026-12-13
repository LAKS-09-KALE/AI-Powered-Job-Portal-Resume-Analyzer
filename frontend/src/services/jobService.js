import api from "./api";

export const jobService = {
  getJobs: async (params = {}) => {
    const res = await api.get("/jobs", { params });
    return res.data;
  },

  getJobById: async (id) => {
    const res = await api.get(`/jobs/${id}`);
    return res.data.job;
  },

  createJob: async (jobData) => {
    const res = await api.post("/jobs", jobData);
    return res.data;
  },

  updateJob: async (id, jobData) => {
    const res = await api.put(`/jobs/${id}`, jobData);
    return res.data;
  },

  deleteJob: async (id) => {
    const res = await api.delete(`/jobs/${id}`);
    return res.data;
  },

  saveJob: async (id) => {
    const res = await api.post(`/jobs/${id}/save`);
    return res.data;
  },

  unsaveJob: async (id) => {
    const res = await api.delete(`/jobs/${id}/save`);
    return res.data;
  },

  getSavedJobs: async () => {
    const res = await api.get("/jobs/saved/all");
    return res.data.jobs || [];
  },

  getRecruiterJobs: async () => {
    const res = await api.get("/recruiter/jobs");
    return res.data.jobs || [];
  }
};

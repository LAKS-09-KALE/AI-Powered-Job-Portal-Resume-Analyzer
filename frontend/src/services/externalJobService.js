import api from "./api";

export const externalJobService = {
  getExternalJobs: async (params = {}) => {
    const res = await api.get("/external-jobs", { params });
    return res.data;
  }
};

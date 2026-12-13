import api from "./api";

export const resumeService = {
  analyzeResume: async (formData) => {
    const res = await api.post("/resume/analyze", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return res.data;
  },

  getHistory: async () => {
    const res = await api.get("/resume/history");
    return res.data.history || [];
  },

  getAnalysisById: async (id) => {
    const res = await api.get(`/resume/${id}`);
    return res.data.analysis;
  },

  deleteAnalysis: async (id) => {
    const res = await api.delete(`/resume/${id}`);
    return res.data;
  }
};

import api from "./api";

export const applicationService = {
  applyToJob: async (formData) => {
    // If formData is FormData instance, send multipart
    const isFormData = formData instanceof FormData;
    const config = isFormData ? { headers: { "Content-Type": "multipart/form-data" } } : {};
    const res = await api.post("/applications", formData, config);
    return res.data;
  },

  getMyApplications: async () => {
    const res = await api.get("/applications/my");
    return res.data.applications || [];
  },

  getRecruiterApplications: async () => {
    const res = await api.get("/applications/recruiter");
    return res.data.applications || [];
  },

  getJobApplicants: async (jobId) => {
    const res = await api.get(`/applications/job/${jobId}`);
    return res.data;
  },

  updateStatus: async (applicationId, status, notes = "") => {
    const res = await api.patch(`/applications/${applicationId}/status`, { status, notes });
    return res.data;
  }
};

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  PlusCircle,
  Edit,
  Trash2,
  Users,
  MapPin,
  DollarSign,
  FileText,
  AlertCircle,
  CheckCircle,
  X
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { jobService } from "../services/jobService";
import { applicationService } from "../services/applicationService";

export default function RecruiterJobsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Job Modal State (Create & Edit)
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [jobForm, setJobForm] = useState({
    title: "",
    company: user?.companyName || "",
    location: "Remote",
    workplaceType: "Remote",
    jobType: "Full-time",
    experienceLevel: "Mid Level",
    salaryMin: "",
    salaryMax: "",
    currency: "USD",
    description: "",
    requirements: "",
    skillsRequired: ""
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [modalError, setModalError] = useState("");

  // Job Applicants Modal
  const [selectedJobForApplicants, setSelectedJobForApplicants] = useState(null);
  const [jobApplicants, setJobApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const myJobs = await jobService.getRecruiterJobs();
      setJobs(myJobs);
    } catch (err) {
      console.error("Failed to load recruiter jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadJobs();
  }, [user]);

  const openCreateModal = () => {
    setEditingJobId(null);
    setJobForm({
      title: "",
      company: user?.companyName || "TechCorp Innovations",
      location: "Remote",
      workplaceType: "Remote",
      jobType: "Full-time",
      experienceLevel: "Mid Level",
      salaryMin: "90000",
      salaryMax: "130000",
      currency: "USD",
      description: "",
      requirements: "",
      skillsRequired: "React, Node.js, Express, MongoDB"
    });
    setModalError("");
    setModalOpen(true);
  };

  const openEditModal = (job) => {
    setEditingJobId(job._id);
    setJobForm({
      title: job.title,
      company: job.company,
      location: job.location,
      workplaceType: job.workplaceType,
      jobType: job.jobType,
      experienceLevel: job.experienceLevel,
      salaryMin: job.salaryMin || "",
      salaryMax: job.salaryMax || "",
      currency: job.currency || "USD",
      description: job.description,
      requirements: job.requirements || "",
      skillsRequired: Array.isArray(job.skillsRequired) ? job.skillsRequired.join(", ") : ""
    });
    setModalError("");
    setModalOpen(true);
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job posting and its applications?")) return;
    try {
      await jobService.deleteJob(id);
      setJobs(jobs.filter((j) => j._id !== id));
    } catch (err) {
      alert("Failed to delete job: " + (err.response?.data?.message || err.message));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setModalError("");

    try {
      const payload = {
        ...jobForm,
        salaryMin: Number(jobForm.salaryMin) || 0,
        salaryMax: Number(jobForm.salaryMax) || 0,
        skillsRequired: jobForm.skillsRequired.split(",").map((s) => s.trim()).filter(Boolean)
      };

      if (editingJobId) {
        await jobService.updateJob(editingJobId, payload);
      } else {
        await jobService.createJob(payload);
      }

      setModalOpen(false);
      loadJobs();
    } catch (err) {
      setModalError(err.response?.data?.message || "Failed to save job posting.");
    } finally {
      setFormSubmitting(false);
    }
  };

  const viewApplicantsForJob = async (job) => {
    setSelectedJobForApplicants(job);
    setLoadingApplicants(true);
    try {
      const data = await applicationService.getJobApplicants(job._id);
      setJobApplicants(data.applicants || []);
    } catch (err) {
      console.error("Failed to load applicants for job:", err);
      setJobApplicants([]);
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleStatusUpdate = async (appId, status) => {
    try {
      await applicationService.updateStatus(appId, status);
      setJobApplicants((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status } : a))
      );
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Job Vacancy Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Create, update, and manage your company's open engineering positions.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-5 py-2.5 rounded-xl btn-gradient text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-500/25 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Job Opening</span>
        </button>
      </div>

      {/* Jobs Grid */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-2xl glass-card animate-pulse"></div>
          ))}
        </div>
      ) : jobs.length > 0 ? (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="glass-card p-6 rounded-2xl border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-slate-700 transition-all"
            >
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white">{job.title}</h3>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 capitalize">
                    {job.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {job.location} ({job.workplaceType})
                  </span>
                  <span>•</span>
                  <span>{job.jobType}</span>
                  <span>•</span>
                  <span className="text-emerald-400 font-semibold">
                    ${job.salaryMin?.toLocaleString()} - ${job.salaryMax?.toLocaleString()}
                  </span>
                </div>

                {job.skillsRequired && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {job.skillsRequired.slice(0, 5).map((skill, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  onClick={() => viewApplicantsForJob(job)}
                  className="px-3.5 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-xs font-semibold text-purple-300 flex items-center gap-1.5 transition-colors"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>View Applicants ({job.applicationsCount || 0})</span>
                </button>

                <button
                  onClick={() => openEditModal(job)}
                  className="p-2 rounded-xl btn-secondary text-slate-300 hover:text-white"
                  title="Edit Job"
                >
                  <Edit className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDeleteJob(job._id)}
                  className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400"
                  title="Delete Job"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-3xl border-slate-800 text-center space-y-3">
          <p className="text-base font-semibold text-slate-300">No job vacancies created yet</p>
          <p className="text-xs text-slate-400">Click the button above to publish your first job opening.</p>
        </div>
      )}

      {/* CREATE / EDIT JOB MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="glass-panel border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 my-8 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">
                {editingJobId ? "Edit Job Posting" : "Create New Job Opening"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
                {modalError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Job Title</label>
                  <input
                    type="text"
                    required
                    value={jobForm.title}
                    onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                    placeholder="e.g. Senior MERN Stack Engineer"
                    className="w-full glass-input text-xs rounded-xl p-2.5"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Company Name</label>
                  <input
                    type="text"
                    required
                    value={jobForm.company}
                    onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                    className="w-full glass-input text-xs rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Location</label>
                  <input
                    type="text"
                    value={jobForm.location}
                    onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                    placeholder="e.g. Remote / Austin, TX"
                    className="w-full glass-input text-xs rounded-xl p-2.5"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Workplace Type</label>
                  <select
                    value={jobForm.workplaceType}
                    onChange={(e) => setJobForm({ ...jobForm, workplaceType: e.target.value })}
                    className="w-full glass-input text-xs rounded-xl p-2.5"
                  >
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Job Type</label>
                  <select
                    value={jobForm.jobType}
                    onChange={(e) => setJobForm({ ...jobForm, jobType: e.target.value })}
                    className="w-full glass-input text-xs rounded-xl p-2.5"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Experience Level</label>
                  <select
                    value={jobForm.experienceLevel}
                    onChange={(e) => setJobForm({ ...jobForm, experienceLevel: e.target.value })}
                    className="w-full glass-input text-xs rounded-xl p-2.5"
                  >
                    <option value="Entry Level">Entry Level</option>
                    <option value="Mid Level">Mid Level</option>
                    <option value="Senior Level">Senior Level</option>
                    <option value="Lead / Executive">Lead / Executive</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Min Salary ($)</label>
                  <input
                    type="number"
                    value={jobForm.salaryMin}
                    onChange={(e) => setJobForm({ ...jobForm, salaryMin: e.target.value })}
                    placeholder="80000"
                    className="w-full glass-input text-xs rounded-xl p-2.5"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Max Salary ($)</label>
                  <input
                    type="number"
                    value={jobForm.salaryMax}
                    onChange={(e) => setJobForm({ ...jobForm, salaryMax: e.target.value })}
                    placeholder="120000"
                    className="w-full glass-input text-xs rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Required Skills (comma separated)</label>
                <input
                  type="text"
                  value={jobForm.skillsRequired}
                  onChange={(e) => setJobForm({ ...jobForm, skillsRequired: e.target.value })}
                  placeholder="React, Node.js, Express, MongoDB, Docker"
                  className="w-full glass-input text-xs rounded-xl p-2.5"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Job Description</label>
                <textarea
                  required
                  rows={4}
                  value={jobForm.description}
                  onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                  placeholder="Describe the role responsibilities, tech stack, and daily work..."
                  className="w-full glass-input text-xs rounded-xl p-2.5"
                ></textarea>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Requirements & Qualifications</label>
                <textarea
                  rows={3}
                  value={jobForm.requirements}
                  onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                  placeholder="List qualifications, years of experience, and degrees..."
                  className="w-full glass-input text-xs rounded-xl p-2.5"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold btn-secondary text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="px-6 py-2 rounded-xl text-xs font-semibold btn-gradient text-white disabled:opacity-50"
                >
                  {formSubmitting ? "Saving..." : editingJobId ? "Save Changes" : "Publish Job Opening"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* APPLICANTS DRAWER / MODAL FOR SELECTED JOB */}
      {selectedJobForApplicants && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="glass-panel border-slate-700 rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 my-8 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">
                  Applicants for: {selectedJobForApplicants.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedJobForApplicants.company} • {jobApplicants.length} submissions received
                </p>
              </div>
              <button
                onClick={() => setSelectedJobForApplicants(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {loadingApplicants ? (
              <div className="text-center py-10 text-xs text-slate-400">Loading applicants...</div>
            ) : jobApplicants.length > 0 ? (
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                {jobApplicants.map((app) => (
                  <div
                    key={app._id}
                    className="glass-card p-4 rounded-2xl border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{app.applicant?.name}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                          ATS Match: {app.matchScore || 70}%
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">
                        Email: <span className="text-slate-300">{app.applicant?.email}</span>
                      </p>
                      {app.applicant?.headline && (
                        <p className="text-xs text-slate-400">{app.applicant.headline}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`http://localhost:5000${app.resumeUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl btn-secondary text-xs text-white flex items-center gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5 text-purple-400" />
                        <span>Resume PDF</span>
                      </a>

                      <select
                        value={app.status}
                        onChange={(e) => handleStatusUpdate(app._id, e.target.value)}
                        className="glass-input text-xs rounded-xl px-2.5 py-1.5 font-semibold capitalize"
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Under Review</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="rejected">Rejected</option>
                        <option value="accepted">Accepted</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-xs text-slate-400">
                No applicants have applied to this job yet.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

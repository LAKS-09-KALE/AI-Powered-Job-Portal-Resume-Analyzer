import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Users,
  CheckCircle,
  Clock,
  PlusCircle,
  FileText,
  ExternalLink,
  ChevronDown,
  Sparkles,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { applicationService } from "../services/applicationService";
import { jobService } from "../services/jobService";

export default function RecruiterDashboardPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const [appsData, myJobs] = await Promise.all([
        applicationService.getRecruiterApplications(),
        jobService.getRecruiterJobs()
      ]);
      setApplications(appsData);
      setJobs(myJobs);
    } catch (err) {
      console.error("Recruiter dashboard data error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadData();
  }, [user]);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      setUpdatingId(appId);
      await applicationService.updateStatus(appId, newStatus);
      setApplications((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status: newStatus } : a))
      );
      setSuccessMsg(`Candidate updated to ${newStatus}`);
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      alert("Failed to update status: " + (err.response?.data?.message || err.message));
    } finally {
      setUpdatingId(null);
    }
  };

  // Pipeline stats
  const totalApplicants = applications.length;
  const pendingCount = applications.filter((a) => a.status === "pending").length;
  const reviewedCount = applications.filter((a) => a.status === "reviewed").length;
  const shortlistedCount = applications.filter((a) => a.status === "shortlisted").length;
  const acceptedCount = applications.filter((a) => a.status === "accepted").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-navy-900 to-navy-950">
        <div className="space-y-2">
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
            Employer & Talent Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {user?.companyName ? `${user.companyName} Talent Hub` : "Recruiter Dashboard"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Screen applications with transparent ATS match scores, manage job openings, and progress candidate pipelines.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/recruiter/jobs"
            className="px-5 py-2.5 rounded-xl btn-gradient text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-500/25"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post & Manage Jobs</span>
          </Link>
        </div>
      </div>

      {successMsg && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          {successMsg}
        </div>
      )}

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Active Job Posts</span>
            <Briefcase className="w-4 h-4 text-electric-400" />
          </div>
          <p className="text-2xl font-bold text-white">{jobs.length}</p>
          <span className="text-[11px] text-slate-500">Live on platform</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Total Applicants</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-purple-400">{totalApplicants}</p>
          <span className="text-[11px] text-slate-500">Submissions received</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Shortlisted</span>
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-emerald-400">{shortlistedCount}</p>
          <span className="text-[11px] text-slate-500">Passed ATS screening</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Pending Review</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-amber-400">{pendingCount}</p>
          <span className="text-[11px] text-slate-500">Action required</span>
        </div>
      </div>

      {/* Candidate Applications Review Table */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" />
              <span>Incoming Candidate Submissions ({applications.length})</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Review candidate ATS compatibility, download original PDF resumes, and update hiring pipeline status.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 rounded-xl glass-card animate-pulse"></div>
            ))}
          </div>
        ) : applications.length > 0 ? (
          <div className="space-y-4">
            {applications.map((app) => (
              <div
                key={app._id}
                className="glass-card p-5 rounded-2xl border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                {/* Candidate Info */}
                <div className="space-y-1.5 max-w-md">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-bold text-white">
                      {app.applicant?.name || "Candidate"}
                    </h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      Match: {app.matchScore || 70}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Applying for: <strong className="text-slate-200">{app.job?.title || "Role"}</strong>
                  </p>
                  <p className="text-xs text-slate-400">
                    Email: <span className="text-slate-300">{app.applicant?.email}</span>
                  </p>
                  {app.coverLetter && (
                    <p className="text-xs italic text-slate-400 line-clamp-1 bg-slate-900/60 p-2 rounded-lg mt-1">
                      "{app.coverLetter}"
                    </p>
                  )}
                </div>

                {/* Resume Download & Status Controls */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`http://localhost:5000${app.resumeUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold btn-secondary text-white flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-purple-400" />
                    <span>Download PDF</span>
                  </a>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-400">Status:</span>
                    <select
                      value={app.status}
                      disabled={updatingId === app._id}
                      onChange={(e) => handleStatusChange(app._id, e.target.value)}
                      className="glass-input text-xs rounded-xl px-3 py-2 font-semibold capitalize"
                    >
                      <option value="pending">Pending</option>
                      <option value="reviewed">Under Review</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="rejected">Rejected</option>
                      <option value="accepted">Accepted / Hired</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-xs text-slate-400">
            No candidate submissions yet. Make sure your job postings are active to receive applicants.
          </div>
        )}
      </div>
    </div>
  );
}

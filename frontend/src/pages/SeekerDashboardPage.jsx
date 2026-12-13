import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  FileText,
  Bookmark,
  Sparkles,
  TrendingUp,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { applicationService } from "../services/applicationService";
import { jobService } from "../services/jobService";
import JobCard from "../components/JobCard";
import AtsScoreGauge from "../components/AtsScoreGauge";

export default function SeekerDashboardPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setLoading(true);
        const [apps, saved, recs] = await Promise.all([
          applicationService.getMyApplications(),
          jobService.getSavedJobs(),
          jobService.getJobs({ limit: 4 })
        ]);
        setApplications(apps);
        setSavedJobs(saved);
        setRecommendedJobs(recs.jobs || []);
      } catch (err) {
        console.error("Dashboard data load error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  // Compute stats
  const totalApps = applications.length;
  const pendingApps = applications.filter((a) => a.status === "pending").length;
  const shortlistedApps = applications.filter((a) => a.status === "shortlisted").length;

  const profileCompletion = () => {
    let score = 30; // base account
    if (user?.headline) score += 15;
    if (user?.bio) score += 15;
    if (user?.skills?.length > 0) score += 20;
    if (user?.resumeUrl) score += 20;
    return Math.min(100, score);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "shortlisted":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "reviewed":
        return "bg-electric-500/10 text-electric-400 border-electric-500/30";
      case "rejected":
        return "bg-rose-500/10 text-rose-400 border-rose-500/30";
      case "accepted":
        return "bg-green-500/10 text-green-400 border-green-500/30";
      default:
        return "bg-amber-500/10 text-amber-400 border-amber-500/30";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-navy-900 to-navy-950">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
              Candidate Dashboard
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Welcome back, {user?.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            {user?.headline || "Full Stack Developer looking for career growth and ATS optimization."}
          </p>

          {/* Profile Completion Bar */}
          <div className="pt-2 max-w-md space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Profile Readiness</span>
              <span className="text-purple-400 font-semibold">{profileCompletion()}%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="btn-gradient h-full rounded-full transition-all duration-500"
                style={{ width: `${profileCompletion()}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            to="/resume-analyzer"
            className="px-5 py-2.5 rounded-xl btn-gradient text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>Analyze Resume</span>
          </Link>
          <Link
            to="/jobs"
            className="px-5 py-2.5 rounded-xl btn-secondary text-white text-xs font-semibold flex items-center justify-center gap-2"
          >
            <Briefcase className="w-4 h-4 text-electric-400" />
            <span>Browse Openings</span>
          </Link>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Applications Sent</span>
            <FileText className="w-4 h-4 text-electric-400" />
          </div>
          <p className="text-2xl font-bold text-white">{totalApps}</p>
          <span className="text-[11px] text-slate-500">Active tracked submissions</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Shortlisted</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-emerald-400">{shortlistedApps}</p>
          <span className="text-[11px] text-slate-500">Selected by recruiters</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Under Review</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-amber-400">{pendingApps}</p>
          <span className="text-[11px] text-slate-500">Awaiting recruiter action</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Bookmarked Jobs</span>
            <Bookmark className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-purple-400">{savedJobs.length}</p>
          <span className="text-[11px] text-slate-500">Saved for later</span>
        </div>
      </div>

      {/* Two Columns: Recent Applications & Saved Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Applications (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-electric-400" />
              <span>Recent Applications ({applications.length})</span>
            </h3>
            <Link
              to="/applications"
              className="text-xs font-semibold text-purple-400 hover:text-purple-300"
            >
              View All Applications →
            </Link>
          </div>

          {applications.length > 0 ? (
            <div className="space-y-3">
              {applications.slice(0, 4).map((app) => (
                <div
                  key={app._id}
                  className="glass-card p-4 rounded-2xl border-slate-800 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-white">
                      {app.job?.title || "Engineering Role"}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {app.job?.company} • Applied on {new Date(app.createdAt).toLocaleDateString()}
                    </p>
                    {app.matchScore > 0 && (
                      <span className="inline-block text-[10px] font-semibold text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                        ATS Match: {app.matchScore}%
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${getStatusBadge(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                    {app.job?._id && (
                      <Link
                        to={`/jobs/${app.job._id}`}
                        className="text-[11px] text-slate-400 hover:text-white"
                      >
                        View Job
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel p-8 rounded-2xl border-slate-800 text-center space-y-3">
              <p className="text-xs text-slate-400">You haven't submitted any job applications yet.</p>
              <Link
                to="/jobs"
                className="inline-block px-4 py-2 rounded-xl text-xs font-semibold btn-gradient text-white"
              >
                Find & Apply to Jobs
              </Link>
            </div>
          )}
        </div>

        {/* Saved Jobs (1 col) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-purple-400" />
              <span>Saved Jobs ({savedJobs.length})</span>
            </h3>
          </div>

          {savedJobs.length > 0 ? (
            <div className="space-y-3">
              {savedJobs.slice(0, 3).map((job) => (
                <div key={job._id} className="glass-card p-4 rounded-2xl border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-white truncate">{job.title}</h4>
                  <p className="text-[11px] text-slate-400">{job.company} • {job.location}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                    <span className="text-[11px] text-emerald-400 font-semibold">
                      {job.salaryMin ? `$${job.salaryMin.toLocaleString()}` : "Competitive"}
                    </span>
                    <Link
                      to={`/jobs/${job._id}`}
                      className="text-xs font-semibold text-purple-400 hover:underline"
                    >
                      View →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel p-6 rounded-2xl border-slate-800 text-center">
              <p className="text-xs text-slate-400">No bookmarked jobs yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

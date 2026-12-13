import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Clock,
  CheckCircle,
  XCircle,
  ExternalLink,
  Building,
  MapPin,
  DollarSign,
  MessageSquare
} from "lucide-react";
import { applicationService } from "../services/applicationService";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadApps() {
      try {
        setLoading(true);
        const data = await applicationService.getMyApplications();
        setApplications(data);
        setFiltered(data);
      } catch (err) {
        console.error("Failed to load applications:", err);
      } finally {
        setLoading(false);
      }
    }
    loadApps();
  }, []);

  useEffect(() => {
    let result = [...applications];

    if (statusFilter !== "all") {
      result = result.filter((a) => a.status === statusFilter);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (a) =>
          a.job?.title?.toLowerCase().includes(term) ||
          a.job?.company?.toLowerCase().includes(term) ||
          a.recruiter?.name?.toLowerCase().includes(term)
      );
    }

    setFiltered(result);
  }, [statusFilter, searchTerm, applications]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "shortlisted":
        return { badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30", label: "Shortlisted" };
      case "reviewed":
        return { badge: "bg-electric-500/10 text-electric-400 border-electric-500/30", label: "Under Review" };
      case "rejected":
        return { badge: "bg-rose-500/10 text-rose-400 border-rose-500/30", label: "Not Selected" };
      case "accepted":
        return { badge: "bg-green-500/10 text-green-400 border-green-500/30", label: "Offer / Accepted" };
      default:
        return { badge: "bg-amber-500/10 text-amber-400 border-amber-500/30", label: "Pending Review" };
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            <span>Application Tracker</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mt-1">
            My Job Applications
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track status progressions, recruiter feedback, and ATS match ratings across all your submissions.
          </p>
        </div>

        <Link
          to="/jobs"
          className="px-5 py-2.5 rounded-xl btn-gradient text-white text-xs font-semibold shrink-0"
        >
          Find More Jobs
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl glass-input w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter by role or company..."
            className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
          />
        </div>

        {/* Status Pill Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {["all", "pending", "reviewed", "shortlisted", "rejected", "accepted"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                statusFilter === status
                  ? "bg-purple-600/30 text-purple-300 border border-purple-500/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-36 rounded-2xl glass-card animate-pulse"></div>
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((app) => {
            const st = getStatusStyle(app.status);
            return (
              <div
                key={app._id}
                className="glass-card p-6 rounded-2xl border-slate-800 hover:border-slate-700 space-y-4 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white hover:text-electric-300 transition-colors">
                        {app.job?.title || "Engineering Position"}
                      </h3>
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${st.badge}`}>
                        {st.label}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 flex items-center gap-2">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      <span>{app.job?.company || "Tech Employer"}</span>
                      <span className="text-slate-600">•</span>
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{app.job?.location || "Remote"}</span>
                      {app.job?.salaryMin && (
                        <>
                          <span className="text-slate-600">•</span>
                          <span className="text-emerald-400 font-semibold">
                            ${app.job.salaryMin.toLocaleString()} - ${app.job.salaryMax?.toLocaleString()}
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  {/* ATS Match Score */}
                  <div className="flex sm:flex-col sm:items-end gap-2 shrink-0">
                    <div className="px-3 py-1 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold">
                      ATS Match: {app.matchScore || 75}%
                    </div>
                    <span className="text-[11px] text-slate-500">
                      Applied {new Date(app.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Cover Letter or Notes */}
                {app.notes && (
                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 space-y-1">
                    <span className="text-[11px] font-bold text-electric-400 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Recruiter Feedback:</span>
                    </span>
                    <p className="italic text-slate-400">{app.notes}</p>
                  </div>
                )}

                {/* Footer Actions */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <a
                    href={`http://localhost:5000${app.resumeUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-purple-400" />
                    <span>View Submitted Resume PDF ({app.resumeOriginalName})</span>
                  </a>

                  {app.job?._id && (
                    <Link
                      to={`/jobs/${app.job._id}`}
                      className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1"
                    >
                      <span>View Job Posting</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-3xl border-slate-800 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-300">No applications found</p>
          <p className="text-xs text-slate-400">
            {searchTerm || statusFilter !== "all"
              ? "Try clearing filters to see all applications."
              : "You haven't submitted any job applications yet."}
          </p>
          <Link
            to="/jobs"
            className="inline-block px-5 py-2.5 rounded-xl btn-gradient text-white text-xs font-semibold"
          >
            Find Openings
          </Link>
        </div>
      )}
    </div>
  );
}

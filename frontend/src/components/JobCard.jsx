import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  DollarSign,
  Bookmark,
  ExternalLink,
  CheckCircle,
  Building2,
  Clock
} from "lucide-react";
import { jobService } from "../services/jobService";
import { useAuth } from "../context/AuthContext";

export default function JobCard({ job, isSavedInitial = false, onSaveToggle }) {
  const { user, isJobSeeker } = useAuth();
  const [saved, setSaved] = useState(isSavedInitial);
  const [loading, setLoading] = useState(false);

  const isExternal = job.isExternal;

  const handleBookmark = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    try {
      setLoading(true);
      if (saved) {
        await jobService.unsaveJob(job._id);
        setSaved(false);
      } else {
        await jobService.saveJob(job._id);
        setSaved(true);
      }
      if (onSaveToggle) onSaveToggle(job._id, !saved);
    } catch (err) {
      console.error("Bookmark toggle failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatSalary = () => {
    if (job.salary) return job.salary;
    if (job.salaryMin && job.salaryMax) {
      return `$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}`;
    }
    if (job.salaryMax) return `Up to $${job.salaryMax.toLocaleString()}`;
    return "Competitive Salary";
  };

  const getCompanyInitial = () => {
    return (job.company || "C").slice(0, 1).toUpperCase();
  };

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80 hover:border-purple-500/40 flex flex-col justify-between transition-all duration-300 group">
      <div>
        {/* Header: Company & Badges */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-navy-900 border border-slate-700/80 flex items-center justify-center text-lg font-bold text-electric-400 group-hover:border-purple-500/50 transition-colors shadow-inner">
              {getCompanyInitial()}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors truncate max-w-[180px]">
                  {job.company}
                </h4>
                {!isExternal ? (
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" title="Verified Recruiter" />
                ) : (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {job.source || "External"}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-slate-500" />
                <span className="truncate max-w-[170px]">{job.location || "Remote"}</span>
              </p>
            </div>
          </div>

          {/* Bookmark Button (only for internal jobs & logged-in seekers) */}
          {!isExternal && isJobSeeker && (
            <button
              onClick={handleBookmark}
              disabled={loading}
              className={`p-2 rounded-xl border transition-colors ${
                saved
                  ? "bg-purple-500/20 border-purple-500/40 text-purple-400"
                  : "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
              title={saved ? "Remove bookmark" : "Save job"}
            >
              <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
            </button>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-white mb-2 line-clamp-1 group-hover:text-electric-300 transition-colors">
          {job.title}
        </h3>

        {/* Description Snippet */}
        <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
          {job.description}
        </p>

        {/* Badges / Meta Info */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700/60">
            <Briefcase className="w-3 h-3 text-electric-400" />
            {job.jobType || "Full-time"}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700/60">
            <Building2 className="w-3 h-3 text-purple-400" />
            {job.workplaceType || "Remote"}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-emerald-950/40 text-emerald-400 border border-emerald-800/40">
            <DollarSign className="w-3 h-3" />
            {formatSalary()}
          </span>
        </div>

        {/* Skills Tags */}
        {((job.skillsRequired && job.skillsRequired.length > 0) || (job.tags && job.tags.length > 0)) && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {(job.skillsRequired || job.tags || []).slice(0, 4).map((skill, index) => (
              <span
                key={index}
                className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20"
              >
                {skill}
              </span>
            ))}
            {(job.skillsRequired || job.tags || []).length > 4 && (
              <span className="text-[10px] text-slate-500 px-1 py-0.5">
                +{ (job.skillsRequired || job.tags || []).length - 4 } more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between">
        <div className="text-[11px] text-slate-500 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>
            {job.createdAt
              ? new Date(job.createdAt).toLocaleDateString()
              : job.publicationDate
              ? new Date(job.publicationDate).toLocaleDateString()
              : "Recently posted"}
          </span>
        </div>

        {isExternal ? (
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 border border-amber-500/30 transition-colors"
          >
            <span>Apply on {job.source || "Partner"}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <Link
            to={`/jobs/${job._id}`}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold btn-gradient text-white shadow-sm shadow-purple-500/20 hover:scale-[1.02] transition-transform"
          >
            <span>View & Apply</span>
          </Link>
        )}
      </div>
    </div>
  );
}

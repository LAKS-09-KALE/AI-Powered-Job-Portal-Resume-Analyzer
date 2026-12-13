import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Bookmark,
  User,
  PlusCircle,
  Users,
  Sparkles,
  ShieldAlert,
  LogOut,
  Sliders
} from "lucide-react";

export default function Sidebar() {
  const { user, logout, isJobSeeker, isRecruiter, isAdmin } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="w-64 glass-panel border-r border-slate-800/80 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between hidden md:flex">
      <div className="space-y-6">
        {/* User Card */}
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-electric-500 flex items-center justify-center font-bold text-white text-base shadow-md shadow-purple-500/20">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-sm font-semibold text-white truncate">{user?.name}</h4>
            <span className="text-[11px] text-purple-400 capitalize font-medium">
              {user?.role === "jobseeker" ? "Job Seeker" : user?.role}
            </span>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="space-y-1">
          {/* Common / Seeker Links */}
          {isJobSeeker && (
            <>
              <div className="px-3 py-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Candidate Portal
              </div>
              <Link
                to="/dashboard"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/dashboard")
                    ? "bg-electric-600/20 text-electric-400 border border-electric-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard Overview
              </Link>
              <Link
                to="/resume-analyzer"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/resume-analyzer")
                    ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                Resume ATS Analyzer
              </Link>
              <Link
                to="/applications"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/applications")
                    ? "bg-electric-600/20 text-electric-400 border border-electric-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <FileText className="w-4 h-4" />
                My Applications
              </Link>
              <Link
                to="/jobs"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/jobs")
                    ? "bg-electric-600/20 text-electric-400 border border-electric-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Explore Jobs
              </Link>
            </>
          )}

          {/* Recruiter Links */}
          {isRecruiter && (
            <>
              <div className="px-3 py-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Recruiter Hub
              </div>
              <Link
                to="/recruiter/dashboard"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/recruiter/dashboard")
                    ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Recruiter Dashboard
              </Link>
              <Link
                to="/recruiter/jobs"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/recruiter/jobs")
                    ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Manage Job Postings
              </Link>
              <Link
                to="/resume-analyzer"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/resume-analyzer")
                    ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                Screen Candidate Resume
              </Link>
            </>
          )}

          {/* Admin Links */}
          {isAdmin && (
            <>
              <div className="px-3 py-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Admin Control
              </div>
              <Link
                to="/admin/dashboard"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/admin/dashboard")
                    ? "bg-amber-600/20 text-amber-300 border border-amber-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Sliders className="w-4 h-4 text-amber-400" />
                Admin Analytics & Users
              </Link>
              <Link
                to="/jobs"
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive("/jobs")
                    ? "bg-slate-800 text-electric-400"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Moderation (Jobs)
              </Link>
            </>
          )}

          {/* General Links */}
          <div className="px-3 py-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase pt-4">
            Account & Settings
          </div>
          <Link
            to="/profile"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              isActive("/profile")
                ? "bg-slate-800 text-white font-semibold"
                : "text-slate-300 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            <User className="w-4 h-4 text-emerald-400" />
            My Profile
          </Link>
        </nav>
      </div>

      {/* Logout button */}
      <div className="pt-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Log Out
        </button>
      </div>
    </aside>
  );
}

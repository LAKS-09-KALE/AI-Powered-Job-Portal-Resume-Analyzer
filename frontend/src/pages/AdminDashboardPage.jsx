import { useState, useEffect } from "react";
import {
  ShieldCheck,
  Users,
  Briefcase,
  FileText,
  Trash2,
  Search,
  Activity,
  AlertTriangle,
  Cpu,
  RefreshCw,
  CheckCircle2
} from "lucide-react";
import { adminService } from "../services/adminService";
import api from "../services/api";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [health, setHealth] = useState(null);
  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const [statsData, usersData, healthRes] = await Promise.all([
        adminService.getStats(),
        adminService.getUsers({ role: roleFilter, search: searchTerm }),
        api.get("/health").catch(() => ({ data: { status: "degraded" } }))
      ]);
      setStats(statsData);
      setUsers(usersData.users || []);
      setHealth(healthRes.data);
    } catch (err) {
      console.error("Admin dashboard data error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [roleFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    loadData();
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await adminService.updateUserRole(userId, newRole);
      setMessage(`User role updated to ${newRole}`);
      setTimeout(() => setMessage(""), 3000);
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
      );
    } catch (err) {
      alert("Role update failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete user ${userName} and all their records?`)) return;
    try {
      await adminService.deleteUser(userId);
      setUsers(users.filter((u) => u._id !== userId));
      setMessage(`User ${userName} deleted`);
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      alert("Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Platform Administration</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mt-1">
            System Overview & User Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Monitor real-time system metrics, manage user role permissions, and supervise platform activity.
          </p>
        </div>

        {/* Health Indicator */}
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>API Status: <strong className="text-emerald-400">{health?.status || "Healthy"}</strong></span>
        </div>
      </div>

      {message && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          {message}
        </div>
      )}

      {/* Metrics Grid */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Total Registered Users</span>
              <Users className="w-4 h-4 text-electric-400" />
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalUsers}</p>
            <span className="text-[11px] text-slate-500">
              {stats.totalJobSeekers} Seekers • {stats.totalRecruiters} Recruiters
            </span>
          </div>

          <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Total Job Postings</span>
              <Briefcase className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-purple-400">{stats.totalJobs}</p>
            <span className="text-[11px] text-slate-500">
              {stats.activeJobs} Active • {stats.closedJobs} Closed
            </span>
          </div>

          <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Applications Submitted</span>
              <FileText className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-bold text-emerald-400">{stats.totalApplications}</p>
            <span className="text-[11px] text-slate-500">Across all platform jobs</span>
          </div>

          <div className="glass-card p-5 rounded-2xl border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Resumes Analyzed</span>
              <Cpu className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-amber-400">{stats.totalResumesAnalyzed}</p>
            <span className="text-[11px] text-slate-500">Through ATS scoring engine</span>
          </div>
        </div>
      )}

      {/* User Management Section */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-electric-400" />
              <span>Platform Users Directory ({users.length})</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Change user authorization roles or delete accounts.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex items-center gap-2.5">
            <form onSubmit={handleSearch} className="flex items-center gap-2 px-3 py-1.5 rounded-xl glass-input">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or email..."
                className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-48"
              />
            </form>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="glass-input text-xs rounded-xl px-3 py-1.5 font-medium"
            >
              <option value="all">All Roles</option>
              <option value="jobseeker">Job Seekers</option>
              <option value="recruiter">Recruiters</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        {loading ? (
          <div className="text-center py-10 text-xs text-slate-400">Loading user records...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4 font-semibold">User</th>
                  <th className="py-3 px-4 font-semibold">Email</th>
                  <th className="py-3 px-4 font-semibold">Current Role</th>
                  <th className="py-3 px-4 font-semibold">Change Role</th>
                  <th className="py-3 px-4 font-semibold">Joined</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-white">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-white text-xs">
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span>{u.name}</span>
                          {u.companyName && (
                            <span className="text-[10px] text-slate-400 block">{u.companyName}</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{u.email}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                          u.role === "admin"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : u.role === "recruiter"
                            ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                            : "bg-electric-500/10 text-electric-400 border border-electric-500/20"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                        className="glass-input text-[11px] rounded-lg px-2 py-1 font-medium capitalize"
                      >
                        <option value="jobseeker">Job Seeker</option>
                        <option value="recruiter">Recruiter</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleDeleteUser(u._id, u.name)}
                        className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                        title="Delete User"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

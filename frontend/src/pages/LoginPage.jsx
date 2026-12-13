import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Lock, Mail, ArrowRight, ShieldCheck, UserCheck, Briefcase } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setBusy(true);

    const result = await login(email, password);
    setBusy(false);

    if (result.success) {
      if (result.user.role === "admin") navigate("/admin/dashboard");
      else if (result.user.role === "recruiter") navigate("/recruiter/dashboard");
      else navigate(redirectPath);
    } else {
      setErrorMessage(result.message);
    }
  };

  // Demo 1-Click Credential Fill
  const fillDemoCredentials = (role) => {
    if (role === "seeker") {
      setEmail("seeker@example.com");
      setPassword("Password123!");
    } else if (role === "recruiter") {
      setEmail("recruiter@techcorp.com");
      setPassword("Password123!");
    } else if (role === "admin") {
      setEmail("admin@aijobportal.com");
      setPassword("Password123!");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full glass-panel p-8 rounded-3xl border-slate-800 space-y-6 shadow-2xl relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-2 bg-gradient-to-r from-electric-500 to-purple-500 rounded-full"></div>

        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Welcome Back</h2>
          <p className="text-xs text-slate-400">
            Sign in to access your dashboard, job postings, and ATS diagnostics
          </p>
        </div>

        {/* 1-Click Demo Quick Fill Buttons */}
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block text-center">
            ⚡ Quick 1-Click Demo Evaluation Logins
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => fillDemoCredentials("seeker")}
              className="px-2 py-1.5 rounded-lg bg-electric-600/20 hover:bg-electric-600/30 border border-electric-500/30 text-[11px] font-medium text-electric-300 transition-colors"
            >
              Job Seeker
            </button>
            <button
              type="button"
              onClick={() => fillDemoCredentials("recruiter")}
              className="px-2 py-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-[11px] font-medium text-purple-300 transition-colors"
            >
              Recruiter
            </button>
            <button
              type="button"
              onClick={() => fillDemoCredentials("admin")}
              className="px-2 py-1.5 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/30 text-[11px] font-medium text-amber-300 transition-colors"
            >
              Admin
            </button>
          </div>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 block">Email Address</label>
            <div className="flex items-center px-3.5 py-2.5 rounded-xl glass-input">
              <Mail className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 block">Password</label>
            </div>
            <div className="flex items-center px-3.5 py-2.5 rounded-xl glass-input">
              <Lock className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full py-3 rounded-xl btn-gradient text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50"
          >
            <span>{busy ? "Authenticating..." : "Sign In to Account"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-400">
          Don't have an account yet?{" "}
          <Link to="/register" className="text-purple-400 font-semibold hover:underline">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
}

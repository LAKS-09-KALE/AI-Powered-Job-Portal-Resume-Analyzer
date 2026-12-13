import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Lock, Building, Globe, ArrowRight, UserCheck, Briefcase } from "lucide-react";

export default function RegisterPage() {
  const [role, setRole] = useState("jobseeker"); // "jobseeker" | "recruiter"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setBusy(true);

    const payload = {
      name,
      email,
      password,
      role,
      companyName: role === "recruiter" ? companyName : "",
      companyWebsite: role === "recruiter" ? companyWebsite : ""
    };

    const result = await register(payload);
    setBusy(false);

    if (result.success) {
      if (role === "recruiter") navigate("/recruiter/dashboard");
      else navigate("/dashboard");
    } else {
      setErrorMessage(result.message);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full glass-panel p-8 rounded-3xl border-slate-800 space-y-6 shadow-2xl relative overflow-hidden">
        {/* Accent Top Border */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-2 bg-gradient-to-r from-electric-500 to-purple-500 rounded-full"></div>

        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Create an Account</h2>
          <p className="text-xs text-slate-400">
            Join NextStep AI to find verified tech roles or hire top engineering talent
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-2 gap-3 p-1 rounded-2xl bg-slate-900 border border-slate-800">
          <button
            type="button"
            onClick={() => setRole("jobseeker")}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              role === "jobseeker"
                ? "btn-gradient text-white shadow-md shadow-purple-500/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Job Seeker</span>
          </button>
          <button
            type="button"
            onClick={() => setRole("recruiter")}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              role === "recruiter"
                ? "btn-gradient text-white shadow-md shadow-purple-500/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Recruiter / Employer</span>
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 block">Full Name</label>
            <div className="flex items-center px-3.5 py-2.5 rounded-xl glass-input">
              <User className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 block">Work Email</label>
            <div className="flex items-center px-3.5 py-2.5 rounded-xl glass-input">
              <Mail className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 block">Password (min. 6 characters)</label>
            <div className="flex items-center px-3.5 py-2.5 rounded-xl glass-input">
              <Lock className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
          </div>

          {/* Recruiter-Specific Fields */}
          {role === "recruiter" && (
            <div className="space-y-4 pt-2 border-t border-slate-800">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Company Name</label>
                <div className="flex items-center px-3.5 py-2.5 rounded-xl glass-input">
                  <Building className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="TechCorp Innovations"
                    className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Company Website (Optional)</label>
                <div className="flex items-center px-3.5 py-2.5 rounded-xl glass-input">
                  <Globe className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
                  <input
                    type="url"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    placeholder="https://techcorp.example.com"
                    className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-3 rounded-xl btn-gradient text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50"
          >
            <span>{busy ? "Creating Account..." : `Register as ${role === "recruiter" ? "Recruiter" : "Job Seeker"}`}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-400">
          Already registered?{" "}
          <Link to="/login" className="text-purple-400 font-semibold hover:underline">
            Sign In here
          </Link>
        </p>
      </div>
    </div>
  );
}

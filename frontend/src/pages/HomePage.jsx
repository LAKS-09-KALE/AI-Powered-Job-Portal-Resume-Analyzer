import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Search,
  MapPin,
  Briefcase,
  FileText,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Layers,
  Award
} from "lucide-react";
import JobCard from "../components/JobCard";
import { jobService } from "../services/jobService";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    async function loadFeatured() {
      try {
        const data = await jobService.getJobs({ limit: 6 });
        setFeaturedJobs(data.jobs || []);
      } catch (err) {
        console.error("Failed to load featured jobs:", err);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(search)}&location=${encodeURIComponent(location)}`);
  };

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-20 overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-purple-500/30 text-purple-300 text-xs font-semibold shadow-lg shadow-purple-500/10">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Next-Generation MERN + ATS Architecture</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight sm:leading-none">
            Empower Your Career with{" "}
            <span className="text-gradient">AI-Powered ATS Matching</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Stop guessing ATS algorithms. Upload your resume for transparent 0–100 scoring, section-by-section breakdown, keyword gap analysis, and instant application to verified recruiter roles.
          </p>

          {/* Search Box */}
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-3xl mx-auto mt-8 p-2.5 rounded-2xl glass-panel border-slate-700/80 shadow-2xl flex flex-col md:flex-row items-center gap-2"
          >
            <div className="flex-1 flex items-center gap-2.5 px-3 py-2 w-full">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Role, tech stack, or keyword (e.g. MERN, React, Python)..."
                className="bg-transparent border-none text-white placeholder-slate-400 text-sm focus:outline-none w-full"
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-700"></div>
            <div className="flex-1 flex items-center gap-2.5 px-3 py-2 w-full">
              <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location or 'Remote'..."
                className="bg-transparent border-none text-white placeholder-slate-400 text-sm focus:outline-none w-full"
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto px-6 py-3 rounded-xl btn-gradient text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25 shrink-0"
            >
              <span>Explore Jobs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/resume-analyzer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/30 hover:bg-purple-500/20 transition-colors"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Test Resume with Free ATS Scorer</span>
            </Link>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-electric-400" />
              <span>Browse 50+ Live Partner Jobs</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl glass-panel border-slate-800 text-center">
          <div>
            <p className="text-3xl font-extrabold text-white">98%</p>
            <p className="text-xs text-slate-400 mt-1">ATS Parser Accuracy</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-gradient-cyan">300+</p>
            <p className="text-xs text-slate-400 mt-1">CS Taxonomy Skills</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-purple-400">100%</p>
            <p className="text-xs text-slate-400 mt-1">Transparent Scoring</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-emerald-400">0s</p>
            <p className="text-xs text-slate-400 mt-1">Offline Fallback Latency</p>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 tracking-wider uppercase">
              <TrendingUp className="w-4 h-4" />
              <span>Hiring Now</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Featured Opportunities
            </h2>
          </div>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-400 hover:text-electric-300 transition-colors"
          >
            <span>View All Jobs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 rounded-2xl glass-card animate-pulse"></div>
            ))}
          </div>
        ) : featuredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 glass-panel rounded-2xl border-slate-800">
            <p className="text-sm text-slate-400">No jobs listed currently. Sign in as recruiter to post an opening.</p>
          </div>
        )}
      </section>

      {/* AI Resume Analyzer Spotlight Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-12 glass-panel border-purple-500/30 overflow-hidden bg-gradient-to-r from-navy-900 via-purple-950/40 to-navy-900">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-500/40">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Deterministic ATS Diagnostics</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Benchmark Your Resume Against Strict Recruiter Filters
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Applicant Tracking Systems reject up to 75% of qualified resumes before human eyes ever see them. Our built-in analyzer inspects:
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Section completeness (Contact, Summary, Experience, Education, Skills)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Technical & soft skills density matched to 300+ CS taxonomy terms</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Direct job description keyword alignment with missing skill alerts</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/resume-analyzer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-gradient text-white text-sm font-semibold shadow-lg shadow-purple-500/30"
                >
                  <span>Upload Resume (PDF)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Visual Preview Graphic */}
            <div className="glass-card p-6 rounded-2xl border-slate-700 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-xs font-semibold text-slate-200">Sample Candidate Report</span>
                </div>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  ATS Score: 85/100
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Technical Skills Match</span>
                    <span className="text-purple-400 font-semibold">90%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full rounded-full w-[90%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Job Description Keyword Match</span>
                    <span className="text-electric-400 font-semibold">84%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-electric-500 h-full rounded-full w-[84%]"></div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300">
                  <span className="text-rose-400 font-semibold">Missing Keywords Detected:</span> Docker, AWS, Kubernetes. Add these to boost compatibility.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

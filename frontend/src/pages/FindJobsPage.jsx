import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Filter,
  X,
  Globe,
  CheckCircle,
  Building2,
  RefreshCw
} from "lucide-react";
import JobCard from "../components/JobCard";
import { jobService } from "../services/jobService";
import { externalJobService } from "../services/externalJobService";

export default function FindJobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState("internal"); // "internal" | "external"
  const [jobs, setJobs] = useState([]);
  const [externalJobs, setExternalJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalJobs, setTotalJobs] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Filters State
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [jobType, setJobType] = useState("All");
  const [workplaceType, setWorkplaceType] = useState("All");
  const [experienceLevel, setExperienceLevel] = useState("All");
  const [minSalary, setMinSalary] = useState("");

  // Load Internal Jobs
  const loadInternalJobs = async () => {
    try {
      setLoading(true);
      const params = {
        search,
        location: location === "All" ? "" : location,
        jobType: jobType === "All" ? "" : jobType,
        workplaceType: workplaceType === "All" ? "" : workplaceType,
        experienceLevel: experienceLevel === "All" ? "" : experienceLevel,
        minSalary: minSalary || undefined,
        page: currentPage,
        limit: 9
      };
      const data = await jobService.getJobs(params);
      setJobs(data.jobs || []);
      setTotalJobs(data.totalJobs || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("Failed to load jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load External Jobs
  const loadExternalJobs = async () => {
    try {
      setLoading(true);
      const data = await externalJobService.getExternalJobs({ search, limit: 30 });
      setExternalJobs(data.jobs || []);
    } catch (err) {
      console.error("Failed to load external jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "internal") {
      loadInternalJobs();
    } else {
      loadExternalJobs();
    }
  }, [activeTab, currentPage, jobType, workplaceType, experienceLevel]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    if (activeTab === "internal") {
      loadInternalJobs();
    } else {
      loadExternalJobs();
    }
  };

  const resetFilters = () => {
    setSearch("");
    setLocation("");
    setJobType("All");
    setWorkplaceType("All");
    setExperienceLevel("All");
    setMinSalary("");
    setCurrentPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Discover Tech Opportunities
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Browse verified recruiter openings with transparent ATS matching and live remote feeds.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setActiveTab("internal")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "internal"
                ? "btn-gradient text-white shadow-md shadow-purple-500/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Verified Recruiter Jobs ({totalJobs})</span>
          </button>
          <button
            onClick={() => setActiveTab("external")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "external"
                ? "bg-slate-800 text-amber-300 border border-amber-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Partner Remote Feeds (Remotive/Arbeitnow)</span>
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="glass-panel p-5 rounded-2xl border-slate-800 space-y-4">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 flex items-center gap-2 px-3.5 py-2.5 rounded-xl glass-input">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by role title, technology stack, or company name..."
              className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
            />
          </div>

          <div className="md:col-span-4 flex items-center gap-2 px-3.5 py-2.5 rounded-xl glass-input">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location (e.g. Remote, Austin, Bengaluru)..."
              className="bg-transparent border-none text-white text-xs placeholder-slate-400 focus:outline-none w-full"
            />
          </div>

          <div className="md:col-span-2 flex gap-2">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl btn-gradient text-white text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={resetFilters}
              title="Reset Filters"
              className="p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-400 hover:text-white"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Dropdown Filters (For internal jobs) */}
        {activeTab === "internal" && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-800/80">
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Job Type</label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="w-full glass-input text-xs rounded-lg px-2.5 py-2"
              >
                <option value="All">All Job Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Workplace</label>
              <select
                value={workplaceType}
                onChange={(e) => setWorkplaceType(e.target.value)}
                className="w-full glass-input text-xs rounded-lg px-2.5 py-2"
              >
                <option value="All">All Workplaces</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Experience</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full glass-input text-xs rounded-lg px-2.5 py-2"
              >
                <option value="All">All Experience Levels</option>
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Lead / Executive">Lead / Executive</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Min Salary ($/yr)</label>
              <select
                value={minSalary}
                onChange={(e) => setMinSalary(e.target.value)}
                className="w-full glass-input text-xs rounded-lg px-2.5 py-2"
              >
                <option value="">Any Salary</option>
                <option value="50000">$50,000+</option>
                <option value="80000">$80,000+</option>
                <option value="100000">$100,000+</option>
                <option value="130000">$130,000+</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Job Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 rounded-2xl glass-card animate-pulse"></div>
          ))}
        </div>
      ) : activeTab === "internal" ? (
        jobs.length > 0 ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <button
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-xs text-slate-300 disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-xs text-slate-400 px-3">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-xs text-slate-300 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 glass-panel rounded-2xl border-slate-800 space-y-3">
            <p className="text-base font-semibold text-slate-300">No matching verified jobs found</p>
            <p className="text-xs text-slate-400">Try adjusting your search criteria or resetting filters.</p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl text-xs font-semibold btn-secondary text-white"
            >
              Reset All Filters
            </button>
          </div>
        )
      ) : (
        /* External Jobs Grid */
        externalJobs.length > 0 ? (
          <div className="space-y-6">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center justify-between">
              <span>Showing live feeds directly from Remotive & Arbeitnow APIs. Clicking "Apply" redirects directly to the genuine company listing.</span>
              <span className="font-bold">{externalJobs.length} listings</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {externalJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-16 glass-panel rounded-2xl border-slate-800">
            <p className="text-sm text-slate-400">Could not fetch live partner jobs. Please try again shortly.</p>
          </div>
        )
      )}
    </div>
  );
}

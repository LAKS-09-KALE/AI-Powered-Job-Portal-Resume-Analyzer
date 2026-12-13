import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  DollarSign,
  Building2,
  Calendar,
  CheckCircle,
  FileText,
  UploadCloud,
  Send,
  AlertCircle,
  ArrowLeft,
  Share2,
  Sparkles
} from "lucide-react";
import { jobService } from "../services/jobService";
import { applicationService } from "../services/applicationService";
import { useAuth } from "../context/AuthContext";

export default function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isJobSeeker } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Application Modal state
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [useProfileResume, setUseProfileResume] = useState(true);
  const [uploadedResume, setUploadedResume] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);
  const [applyMessage, setApplyMessage] = useState("");

  useEffect(() => {
    async function loadJob() {
      try {
        setLoading(true);
        const data = await jobService.getJobById(id);
        setJob(data);
      } catch (err) {
        setError(err.response?.data?.message || "Job not found.");
      } finally {
        setLoading(false);
      }
    }
    loadJob();
  }, [id]);

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }

    setSubmitting(true);
    setApplyMessage("");

    try {
      const formData = new FormData();
      formData.append("jobId", id);
      formData.append("coverLetter", coverLetter);

      if (useProfileResume && user.resumeUrl) {
        formData.append("useProfileResume", "true");
      } else if (uploadedResume) {
        formData.append("resume", uploadedResume);
      } else {
        throw new Error("Please select your profile resume or upload a PDF file.");
      }

      const res = await applicationService.applyToJob(formData);
      setApplySuccess(true);
      setApplyMessage(res.message || "Application submitted successfully!");
      setTimeout(() => {
        setApplyModalOpen(false);
      }, 2000);
    } catch (err) {
      setApplyMessage(err.response?.data?.message || err.message || "Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4">
        <div className="h-64 rounded-3xl glass-card animate-pulse"></div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-rose-400 mx-auto" />
        <h2 className="text-xl font-bold text-white">Job Not Found</h2>
        <p className="text-xs text-slate-400">{error || "The requested job posting may have been removed."}</p>
        <Link to="/jobs" className="inline-block px-4 py-2 rounded-xl text-xs font-semibold btn-secondary text-white">
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back button */}
      <Link
        to="/jobs"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Openings</span>
      </Link>

      {/* Main Job Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-800 to-navy-900 border border-slate-700 flex items-center justify-center text-2xl font-bold text-electric-400 shadow-md">
              {(job.company || "C").slice(0, 1).toUpperCase()}
            </div>
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {job.title}
              </h1>
              <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                <span>{job.company}</span>
                <CheckCircle className="w-4 h-4 text-emerald-400" title="Verified Recruiter" />
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>{job.location}</span>
                <span className="text-slate-600">•</span>
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{job.workplaceType}</span>
              </p>
            </div>
          </div>

          {/* Quick Apply Button */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            {isJobSeeker ? (
              <button
                onClick={() => setApplyModalOpen(true)}
                className="px-6 py-3 rounded-xl btn-gradient text-white text-sm font-semibold shadow-lg shadow-purple-500/25 flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <Send className="w-4 h-4" />
                <span>Apply for this Position</span>
              </button>
            ) : !user ? (
              <Link
                to="/login"
                className="px-6 py-3 rounded-xl btn-gradient text-white text-sm font-semibold shadow-lg shadow-purple-500/25"
              >
                Sign In to Apply
              </Link>
            ) : (
              <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400">
                Logged in as {user.role}
              </div>
            )}
            <span className="text-[11px] text-slate-500">
              Posted {new Date(job.createdAt).toLocaleDateString()} • {job.applicationsCount || 0} applicants
            </span>
          </div>
        </div>

        {/* Key Attributes Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Compensation</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
              <DollarSign className="w-3.5 h-3.5" />
              {job.salaryMin && job.salaryMax
                ? `$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}`
                : "Competitive"}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Job Type</span>
            <span className="text-xs font-bold text-white flex items-center gap-1 mt-0.5">
              <Briefcase className="w-3.5 h-3.5 text-electric-400" />
              {job.jobType}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Experience Level</span>
            <span className="text-xs font-bold text-white flex items-center gap-1 mt-0.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              {job.experienceLevel}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Status</span>
            <span className="text-xs font-bold text-emerald-400 capitalize flex items-center gap-1 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              {job.status}
            </span>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Description & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Job Description & Requirements */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white mb-3">Job Description</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {job.description}
              </p>
            </div>

            {job.requirements && (
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Requirements & Qualifications</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {job.requirements}
                </p>
              </div>
            )}

            {job.skillsRequired && job.skillsRequired.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Required Technical Competencies</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skillsRequired.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-xl text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Recruiter Info & AI Matcher Callout */}
        <div className="space-y-6">
          {/* AI Matcher Callout */}
          <div className="p-6 rounded-3xl glass-panel border-purple-500/30 bg-gradient-to-br from-purple-950/30 to-navy-900 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-400">
              <Sparkles className="w-4 h-4" />
              <span>Instant ATS Match</span>
            </div>
            <h4 className="text-sm font-bold text-white">Compare Your Resume to this Role</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Applying automatically runs an ATS compatibility check between your resume and this job's description.
            </p>
            <Link
              to="/resume-analyzer"
              className="inline-block text-xs font-semibold text-purple-300 hover:text-white underline"
            >
              Pre-check with Resume Analyzer →
            </Link>
          </div>

          {/* Recruiter / Company Details */}
          <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Hiring Organization
            </h4>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center font-bold text-white text-sm">
                {(job.company || "C").slice(0, 1)}
              </div>
              <div>
                <h5 className="text-sm font-semibold text-white">{job.company}</h5>
                <p className="text-[11px] text-slate-400">{job.recruiter?.headline || "Verified Employer Partner"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="glass-panel border-slate-700 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">Apply to {job.company}</h3>
                <p className="text-xs text-slate-400">{job.title}</p>
              </div>
              <button
                onClick={() => setApplyModalOpen(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            {applyMessage && (
              <div
                className={`p-3 rounded-xl text-xs font-medium ${
                  applySuccess
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                }`}
              >
                {applyMessage}
              </div>
            )}

            {!applySuccess && (
              <form onSubmit={handleApplySubmit} className="space-y-5">
                {/* Resume Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Choose Resume to Submit
                  </label>

                  {user?.resumeUrl ? (
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-700 bg-slate-900/60 cursor-pointer">
                        <input
                          type="radio"
                          name="resumeOption"
                          checked={useProfileResume}
                          onChange={() => setUseProfileResume(true)}
                          className="text-purple-600 focus:ring-0"
                        />
                        <div className="text-xs">
                          <span className="font-semibold text-white block">
                            Use Saved Profile Resume
                          </span>
                          <span className="text-slate-400 text-[11px]">
                            {user.resumeOriginalName || "Current Resume PDF"}
                          </span>
                        </div>
                      </label>

                      <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-700 bg-slate-900/60 cursor-pointer">
                        <input
                          type="radio"
                          name="resumeOption"
                          checked={!useProfileResume}
                          onChange={() => setUseProfileResume(false)}
                          className="text-purple-600 focus:ring-0"
                        />
                        <span className="text-xs font-semibold text-white">
                          Upload a Different Resume (PDF)
                        </span>
                      </label>
                    </div>
                  ) : (
                    <div className="text-xs text-amber-400 mb-1">
                      No resume on profile yet. Please upload a PDF resume below:
                    </div>
                  )}

                  {(!useProfileResume || !user?.resumeUrl) && (
                    <div className="pt-2">
                      <input
                        type="file"
                        accept=".pdf"
                        required={!useProfileResume || !user?.resumeUrl}
                        onChange={(e) => setUploadedResume(e.target.files?.[0] || null)}
                        className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:btn-secondary file:text-white"
                      />
                    </div>
                  )}
                </div>

                {/* Cover Letter */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Short Cover Note / Introduction (Optional)
                  </label>
                  <textarea
                    rows={4}
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Explain why your experience matches this role..."
                    className="w-full glass-input rounded-xl p-3 text-xs"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setApplyModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold btn-secondary text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2 rounded-xl text-xs font-semibold btn-gradient text-white disabled:opacity-50"
                  >
                    {submitting ? "Submitting Application..." : "Confirm & Submit"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

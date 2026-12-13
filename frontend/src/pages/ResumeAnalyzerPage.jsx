import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  Clock,
  History,
  Target,
  FileCheck,
  Check,
  Info
} from "lucide-react";
import AtsScoreGauge from "../components/AtsScoreGauge";
import { SectionRadarChart, SectionBarBreakdown } from "../components/ResumeCharts";
import { resumeService } from "../services/resumeService";
import { useAuth } from "../context/AuthContext";

export default function ResumeAnalyzerPage() {
  const { user } = useAuth();

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [targetJobTitle, setTargetJobTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load history if user is logged in
  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user]);

  const loadHistory = async () => {
    try {
      const data = await resumeService.getHistory();
      setHistory(data);
    } catch (err) {
      console.error("Failed to load resume history:", err);
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (selected.type !== "application/pdf" && !selected.name.endsWith(".pdf")) {
        setError("Please upload a PDF format resume (.pdf).");
        setFile(null);
        return;
      }
      if (selected.size > 5 * 1024 * 1024) {
        setError("File size exceeds 5MB limit. Please upload a smaller PDF.");
        setFile(null);
        return;
      }
      setError("");
      setFile(selected);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a PDF resume to analyze.");
      return;
    }

    if (!user) {
      setError("Please sign in or create an account to run the ATS analyzer.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      if (jobDescription.trim()) formData.append("jobDescription", jobDescription);
      if (targetJobTitle.trim()) formData.append("targetJobTitle", targetJobTitle);

      const res = await resumeService.analyzeResume(formData);
      setAnalysis(res.analysis);
      loadHistory();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const selectHistoryItem = (item) => {
    setAnalysis(item);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Transparent 0–100 ATS Scoring System</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          AI & Deterministic Resume Analyzer
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          Screen your resume like top Fortune 500 applicant tracking systems. Detect missing keywords, verify section completeness, extract skills, and optimize for target job descriptions.
        </p>
      </div>

      {/* Main Upload Box & Config */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Form (2 cols) */}
        <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* File Dropzone */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 block">
                Upload Resume (PDF format, max 5MB)
              </label>
              <div className="border-2 border-dashed border-slate-700/80 hover:border-purple-500/60 rounded-2xl p-6 sm:p-8 text-center transition-colors bg-slate-900/40 relative cursor-pointer">
                <input
                  type="file"
                  accept=".pdf"
                  required
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl btn-gradient flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {file ? file.name : "Click to select or drag and drop your PDF resume"}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {file ? `${(file.size / 1024).toFixed(1)} KB • Ready for ATS parsing` : "PDF format only. Clean text-based PDFs give best ATS accuracy."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Job Title & Description */}
            <div className="space-y-4 pt-2 border-t border-slate-800/80">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Target Job Title (Optional)</span>
                  <span className="text-[11px] text-slate-500 font-normal">e.g. Senior MERN Stack Engineer</span>
                </label>
                <input
                  type="text"
                  value={targetJobTitle}
                  onChange={(e) => setTargetJobTitle(e.target.value)}
                  placeholder="e.g. Senior Full Stack React/Node Developer"
                  className="w-full glass-input rounded-xl px-3.5 py-2.5 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Target Job Description (Optional - for tailored gap analysis)</span>
                  <span className="text-[11px] text-purple-400 font-normal">Detects Missing Keywords</span>
                </label>
                <textarea
                  rows={4}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job requirements or description here to compute direct ATS keyword match & missing skill gaps..."
                  className="w-full glass-input rounded-xl p-3 text-xs leading-relaxed"
                ></textarea>
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !file}
              className="w-full py-3.5 rounded-xl btn-gradient text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{loading ? "Parsing PDF & Calculating ATS Score..." : "Run AI Resume Diagnostics"}</span>
            </button>
          </form>
        </div>

        {/* Right Info Card & Past History */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Info className="w-4 h-4 text-electric-400" />
              <span>How ATS Scoring Works</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our system uses deterministic, transparent algorithms based on real enterprise hiring criteria:
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0"></span>
                <span><strong>Section Completeness (25%):</strong> Contact info, summary, experience, education, skills.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-electric-400 mt-1.5 shrink-0"></span>
                <span><strong>Technical Skills Depth (30%):</strong> 300+ CS taxonomy terms matching.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                <span><strong>Impact & Verbs (15%):</strong> Quantified metrics (%) and action verbs.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                <span><strong>Job Description Match (20%):</strong> Cosine TF-IDF keyword overlap.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5 shrink-0"></span>
                <span><strong>Length & Formatting (10%):</strong> Ideal word count and clean headings.</span>
              </li>
            </ul>
          </div>

          {/* Past Analyses Quick History */}
          {history.length > 0 && (
            <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <History className="w-4 h-4 text-purple-400" />
                  <span>Previous Analyses</span>
                </h4>
                <span className="text-[11px] text-slate-500">{history.length} saved</span>
              </div>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {history.slice(0, 5).map((item) => (
                  <button
                    key={item._id}
                    onClick={() => selectHistoryItem(item)}
                    className="w-full text-left p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 flex items-center justify-between transition-colors"
                  >
                    <div className="truncate mr-2">
                      <p className="text-xs font-medium text-white truncate">{item.fileName}</p>
                      <span className="text-[10px] text-slate-500">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0">
                      {item.overallScore}%
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ANALYSIS RESULTS DASHBOARD */}
      {analysis && (
        <div className="glass-panel p-6 sm:p-10 rounded-3xl border-purple-500/40 space-y-10 animate-in fade-in duration-500 bg-gradient-to-b from-navy-900 to-navy-950">
          {/* Header Overview */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
                <FileCheck className="w-3.5 h-3.5" />
                <span>Diagnostics Complete: {analysis.fileName}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Comprehensive ATS Evaluation Report
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Evaluated across {analysis.wordCount || 400} extracted words against {analysis.targetJobTitle || "General Role"} requirements.
              </p>
            </div>

            <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400">
              Scoring Mode:{" "}
              <span className="text-purple-400 font-semibold">
                {analysis.isAiGenerated ? "AI-Enhanced (Gemini/OpenAI)" : "Deterministic Rule-Based Engine"}
              </span>
            </div>
          </div>

          {/* Scores Overview Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Overall Gauge */}
            <div className="p-6 rounded-2xl glass-card border-slate-800 flex flex-col items-center justify-center text-center">
              <AtsScoreGauge score={analysis.overallScore} size={190} />
            </div>

            {/* Target Job Compatibility */}
            <div className="p-6 rounded-2xl glass-card border-slate-800 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-electric-600/20 border border-electric-500/30 flex items-center justify-center text-electric-400">
                <Target className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-extrabold text-electric-400">
                  {analysis.jobCompatibilityScore || analysis.overallScore}%
                </span>
                <p className="text-xs font-semibold text-white">Target Job Alignment</p>
                <p className="text-[11px] text-slate-400">
                  Keyword overlap with {analysis.targetJobTitle || "Target Role"}
                </p>
              </div>
            </div>

            {/* Quick Skills Count */}
            <div className="p-6 rounded-2xl glass-card border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Technical Skills Found</span>
                <span className="font-bold text-electric-400 text-sm">{analysis.skills?.technical?.length || 0}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Soft Skills Found</span>
                <span className="font-bold text-purple-400 text-sm">{analysis.skills?.soft?.length || 0}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Missing Key Skills</span>
                <span className="font-bold text-rose-400 text-sm">{analysis.missingSkills?.length || 0}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Identified Strengths</span>
                <span className="font-bold text-emerald-400 text-sm">{analysis.strengths?.length || 0}</span>
              </div>
            </div>
          </div>

          {/* Recharts Visual Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl glass-card border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                <span>Section Completeness Radar</span>
              </h3>
              <p className="text-xs text-slate-400">Multi-axis coverage of core resume sections</p>
              <SectionRadarChart sectionScores={analysis.sectionScores} />
            </div>

            <div className="p-6 rounded-2xl glass-card border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-electric-500"></span>
                <span>Section Scores Breakdown (%)</span>
              </h3>
              <p className="text-xs text-slate-400">Individual score percentage per section</p>
              <SectionBarBreakdown sectionScores={analysis.sectionScores} />
            </div>
          </div>

          {/* Skills Breakdown Grid */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white">Skills Diagnostics</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Technical Skills */}
              <div className="p-5 rounded-2xl glass-card border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-electric-400 uppercase tracking-wider">
                    Technical Skills ({analysis.skills?.technical?.length || 0})
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto">
                  {analysis.skills?.technical?.length ? (
                    analysis.skills.technical.map((skill, i) => (
                      <span
                        key={i}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-electric-500/10 text-electric-300 border border-electric-500/20"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">No technical skills detected</span>
                  )}
                </div>
              </div>

              {/* Soft Skills */}
              <div className="p-5 rounded-2xl glass-card border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                    Soft Skills ({analysis.skills?.soft?.length || 0})
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto">
                  {analysis.skills?.soft?.length ? (
                    analysis.skills.soft.map((skill, i) => (
                      <span
                        key={i}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">No soft skills detected</span>
                  )}
                </div>
              </div>

              {/* Missing Skills */}
              <div className="p-5 rounded-2xl glass-card border-rose-500/30 bg-rose-950/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Missing Keywords ({analysis.missingSkills?.length || 0})</span>
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto">
                  {analysis.missingSkills?.length ? (
                    analysis.missingSkills.map((skill, i) => (
                      <span
                        key={i}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/20"
                      >
                        + {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> All required skills present!
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Strengths, Weaknesses & Actionable Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Strengths */}
            <div className="p-6 rounded-2xl glass-card border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Resume Strengths</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {analysis.strengths?.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="p-6 rounded-2xl glass-card border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Areas for Improvement</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {analysis.weaknesses?.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Step-by-Step Suggestions */}
          <div className="p-6 rounded-2xl glass-panel border-purple-500/30 bg-purple-950/20 space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-purple-400" />
              <span>Actionable Recommendations to Boost ATS Score</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysis.suggestions?.map((sug, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-purple-600/30 text-purple-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">{sug}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

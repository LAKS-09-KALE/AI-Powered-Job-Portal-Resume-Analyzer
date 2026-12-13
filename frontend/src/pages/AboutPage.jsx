import { Link } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  CheckCircle2,
  Database,
  Server,
  Globe,
  ArrowRight
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>B.Tech CSE Minor Project II</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          About NextStep AI & The ATS Engine
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          A production-style recruitment ecosystem engineered to solve the transparency crisis in modern hiring software.
        </p>
      </div>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            <span>The Problem: The "Black Box" ATS</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Over 75% of online job applications are filtered out by enterprise Applicant Tracking Systems (ATS) before reaching human recruiters. Candidates receive generic rejection emails with zero visibility into why their resumes failed, leading to frustration and misaligned applications.
          </p>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-3xl border-purple-500/30 space-y-4 bg-gradient-to-br from-purple-950/20 to-navy-900">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>The Solution: Transparent Scoring</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            NextStep AI provides an open, deterministic 0–100 ATS diagnostic system. It evaluates section completeness, maps 300+ CS taxonomy skills, inspects action verbs and quantified impact metrics, and performs cosine similarity matching against targeted job descriptions.
          </p>
        </div>
      </div>

      {/* Scoring Formula Breakdown */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-purple-400" />
          <span>Transparent 100-Point ATS Algorithm</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl glass-card border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white">Section Completeness</h4>
              <span className="text-xs font-bold text-purple-400">25 Pts</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Detects standard headers: Contact details, Professional Summary, Work Experience with dates, Education credentials, and Skills lists.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white">Technical Skills Depth</h4>
              <span className="text-xs font-bold text-electric-400">30 Pts</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Token boundary matching across a curated dictionary of 300+ computer science languages, frameworks, databases, and cloud tools.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white">Target Job Alignment</h4>
              <span className="text-xs font-bold text-emerald-400">20 Pts</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Jaccard & Cosine TF-IDF token overlap comparing candidate experience directly against the requirements of the job opening.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white">Impact & Action Verbs</h4>
              <span className="text-xs font-bold text-amber-400">15 Pts</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Detection of measurable numbers (% gains, latency reduction, user counts) and strong engineering action verbs.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white">Formatting & Length</h4>
              <span className="text-xs font-bold text-pink-400">10 Pts</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Word count validation (350–1000 words optimal for 1-2 page resumes) and standard bullet markers parsing.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card border-purple-500/20 space-y-2 bg-purple-950/20">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white">Generative AI Option</h4>
              <span className="text-xs font-bold text-purple-300">Enhanced</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Optional Google Gemini / OpenAI integration via backend environment variables for nuanced qualitative advice.
            </p>
          </div>
        </div>
      </div>

      {/* Technology Stack Grid */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-electric-400" />
          <span>Full Stack MERN Architecture</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl glass-card border-slate-800">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">Frontend</h4>
            <ul className="text-xs text-slate-300 space-y-1">
              <li>• React.js 18 + Vite</li>
              <li>• Tailwind CSS v3</li>
              <li>• React Router DOM v6</li>
              <li>• Lucide React Icons</li>
              <li>• Recharts (Radar/Bar)</li>
              <li>• Axios Interceptors</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl glass-card border-slate-800">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Backend</h4>
            <ul className="text-xs text-slate-300 space-y-1">
              <li>• Node.js & Express.js</li>
              <li>• JWT Authentication</li>
              <li>• bcrypt.js Password Hash</li>
              <li>• Multer PDF Uploads</li>
              <li>• pdf-parse Text Extractor</li>
              <li>• Express Rate Limiter</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl glass-card border-slate-800">
            <h4 className="text-xs font-bold text-green-400 uppercase tracking-wider mb-2">Database</h4>
            <ul className="text-xs text-slate-300 space-y-1">
              <li>• MongoDB Atlas / Local</li>
              <li>• Mongoose ODM</li>
              <li>• Text Search Indexes</li>
              <li>• Compound Uniques</li>
              <li>• Automated Cascades</li>
              <li>• DB Seeder Scripts</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl glass-card border-slate-800">
            <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">Integrations</h4>
            <ul className="text-xs text-slate-300 space-y-1">
              <li>• Remotive Remote Jobs API</li>
              <li>• Arbeitnow Job Board API</li>
              <li>• Google Gemini AI Hook</li>
              <li>• Deterministic Fallback</li>
              <li>• Postman Test Scripts</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

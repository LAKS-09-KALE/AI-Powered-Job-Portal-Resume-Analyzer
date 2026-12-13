import { Link } from "react-router-dom";
import { Briefcase, Heart, Shield, Cpu, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-navy-950 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                NextStep <span className="text-gradient">AI</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Production-grade AI-Powered Job Portal and ATS Resume Analyzer built with MongoDB, Express, React, and Node.js.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>JWT & Role-Protected Endpoints</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Explore Platform
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/jobs" className="hover:text-electric-400 transition-colors">
                  Find Jobs & Openings
                </Link>
              </li>
              <li>
                <Link to="/resume-analyzer" className="hover:text-purple-400 transition-colors">
                  AI Resume ATS Analyzer
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About the Project
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Architecture / Tech Stack */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Technology Stack
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>React.js + Vite + Tailwind CSS</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Node.js + Express.js REST APIs</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                <span>MongoDB Atlas & Mongoose ODM</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                <span>Dual AI + Rule-based ATS Engine</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span>Remotive & Arbeitnow Job Feeds</span>
              </li>
            </ul>
          </div>

          {/* College Project Disclaimer */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Project Specification
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              B.Tech Computer Science and Engineering Minor Project II. Designed with production-style software architecture, Postman API collections, and verified workflows.
            </p>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
              <div className="flex items-center gap-1.5 text-purple-400 font-medium mb-1">
                <Cpu className="w-3.5 h-3.5" />
                <span>Deterministic Scoring Engine</span>
              </div>
              ATS scores are calculated transparently based on keyword density, section completeness, and job alignment.
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 NextStep AI. Academic Minor Project. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">
              Documentation
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              API Health
            </Link>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Built for CSE Evaluators & Hiring Teams</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import { Mail, MessageSquare, Phone, MapPin, CheckCircle, ChevronDown, ChevronUp, Send, HelpCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 4000);
  };

  const faqs = [
    {
      q: "Does the ATS Resume Analyzer require a paid OpenAI or Gemini API key?",
      a: "No! The system is built with a 100% free, local deterministic ATS scoring engine by default. It parses your PDF text, tests for 300+ CS taxonomy skills, evaluates section completeness, and calculates keyword matches locally without needing any external paid API."
    },
    {
      q: "How are candidate applications scored when applying to jobs?",
      a: "When a job seeker submits an application, the backend automatically extracts text from the chosen resume and compares it against the job's title, description, and requirements using token overlap to compute an objective 0–100 match score."
    },
    {
      q: "Where do external remote job listings originate?",
      a: "External job listings are fetched directly through our backend proxy from verified providers including the Remotive API and Arbeitnow API, and cached for 15 minutes to preserve network performance."
    },
    {
      q: "How can evaluators quickly test recruiter and admin capabilities?",
      a: "On the Login page, click the 1-Click Demo buttons ('Job Seeker', 'Recruiter', or 'Admin') to immediately authenticate with verified test accounts without manual registration."
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Contact & Evaluation Support
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          Have questions regarding the project implementation, ATS scoring methodology, or recruiter pipelines? Reach out to our engineering team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-white">Send an In-Platform Inquiry</h2>
            <p className="text-xs text-slate-400">Fill in the form to contact platform administrators.</p>
          </div>

          {submitted && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Thank you! Your inquiry has been received.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Dr. Examiner / Evaluator"
                  className="w-full glass-input text-xs rounded-xl p-2.5"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Your Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="examiner@university.edu"
                  className="w-full glass-input text-xs rounded-xl p-2.5"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Subject</label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Minor Project II Evaluation Inquiry"
                className="w-full glass-input text-xs rounded-xl p-2.5"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Message</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share your feedback or questions regarding the system..."
                className="w-full glass-input text-xs rounded-xl p-3"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl btn-gradient text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
            >
              <Send className="w-4 h-4" />
              <span>Submit Message</span>
            </button>
          </form>
        </div>

        {/* Contact Info & Details */}
        <div className="space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white">Project Information</h3>
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Academic Email</h4>
                  <p className="text-slate-400">developer@student.university.edu</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-electric-600/20 text-electric-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Department</h4>
                  <p className="text-slate-400">Department of Computer Science & Engineering</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Local API Status</h4>
                  <p className="text-slate-400">http://localhost:5000/api/health (Operational)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive FAQs */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-purple-400" />
              <span>Frequently Asked Questions</span>
            </h3>

            <div className="space-y-2">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-slate-800 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full p-3 text-left text-xs font-semibold text-slate-200 flex items-center justify-between hover:bg-slate-900/60 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {activeFaq === idx ? <ChevronUp className="w-4 h-4 shrink-0 text-purple-400" /> : <ChevronDown className="w-4 h-4 shrink-0 text-slate-500" />}
                  </button>
                  {activeFaq === idx && (
                    <div className="p-3 bg-slate-900/40 border-t border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

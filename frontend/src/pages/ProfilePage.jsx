import { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  FileText,
  UploadCloud,
  CheckCircle,
  Plus,
  Trash2,
  Save,
  AlertCircle
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, updateProfile, uploadResume } = useAuth();

  const [form, setForm] = useState({
    name: "",
    headline: "",
    bio: "",
    phone: "",
    location: "",
    skills: [],
    companyName: "",
    companyWebsite: ""
  });

  const [skillInput, setSkillInput] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        headline: user.headline || "",
        bio: user.bio || "",
        phone: user.phone || "",
        location: user.location || "",
        skills: user.skills || [],
        companyName: user.companyName || "",
        companyWebsite: user.companyWebsite || ""
      });
    }
  }, [user]);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !form.skills.includes(skillInput.trim())) {
      setForm({ ...form, skills: [...form.skills, skillInput.trim()] });
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setForm({ ...form, skills: form.skills.filter((s) => s !== skillToRemove) });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    const res = await updateProfile(form);
    setSaving(false);

    if (res.success) {
      setMessage("Profile updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } else {
      setError(res.message);
    }
  };

  const handleUploadResume = async (e) => {
    e.preventDefault();
    if (!resumeFile) return;

    setUploadingResume(true);
    setMessage("");
    setError("");

    const res = await uploadResume(resumeFile);
    setUploadingResume(false);

    if (res.success) {
      setMessage("Default profile resume updated successfully!");
      setResumeFile(null);
      setTimeout(() => setMessage(""), 3000);
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">User Profile & Settings</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Keep your professional details and resume updated to improve ATS matching accuracy.
        </p>
      </div>

      {message && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {/* Profile Form */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
        <form onSubmit={handleSaveProfile} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full glass-input text-xs rounded-xl p-2.5"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Email Address (Read-Only)</label>
              <input
                type="email"
                disabled
                value={user?.email || ""}
                className="w-full glass-input text-xs rounded-xl p-2.5 opacity-60 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Professional Headline</label>
            <input
              type="text"
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              placeholder="e.g. Senior MERN Stack Developer | React & Node.js Specialist"
              className="w-full glass-input text-xs rounded-xl p-2.5"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Phone Number</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
                className="w-full glass-input text-xs rounded-xl p-2.5"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. San Francisco, CA / Remote"
                className="w-full glass-input text-xs rounded-xl p-2.5"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Bio / Career Overview</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Tell recruiters about your background, specializations, and goals..."
              className="w-full glass-input text-xs rounded-xl p-3"
            ></textarea>
          </div>

          {/* Recruiter-specific Company Details */}
          {user?.role === "recruiter" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Company Name</label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="w-full glass-input text-xs rounded-xl p-2.5"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Company Website</label>
                <input
                  type="url"
                  value={form.companyWebsite}
                  onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                  className="w-full glass-input text-xs rounded-xl p-2.5"
                />
              </div>
            </div>
          )}

          {/* Skills Tag Input */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <label className="text-xs font-semibold text-slate-300 block">
              Core Technical Skills ({form.skills.length})
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="Type skill and click Add (e.g. TypeScript, Docker, MongoDB)..."
                className="w-full glass-input text-xs rounded-xl p-2.5"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-4 py-2 rounded-xl btn-secondary text-xs font-semibold text-white shrink-0"
              >
                Add Skill
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {form.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="hover:text-rose-400"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-800">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl btn-gradient text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-500/25"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving Changes..." : "Save Profile Details"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Resume Management Section (Job Seekers) */}
      {user?.role === "jobseeker" && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" />
                <span>Primary PDF Resume</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Saved resume automatically used when submitting 1-click applications.
              </p>
            </div>
            {user.resumeUrl && (
              <a
                href={`http://localhost:5000${user.resumeUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold btn-secondary text-white flex items-center gap-1.5"
              >
                <span>View Current PDF</span>
              </a>
            )}
          </div>

          <form onSubmit={handleUploadResume} className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="file"
              accept=".pdf"
              required
              onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:btn-secondary file:text-white"
            />
            <button
              type="submit"
              disabled={uploadingResume || !resumeFile}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl btn-gradient text-white text-xs font-semibold shrink-0 disabled:opacity-50"
            >
              {uploadingResume ? "Uploading..." : "Upload New Resume PDF"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

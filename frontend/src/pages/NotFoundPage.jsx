import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md w-full glass-panel p-8 sm:p-12 rounded-3xl border-slate-800 space-y-6">
        <div className="w-16 h-16 rounded-3xl btn-gradient flex items-center justify-center mx-auto text-white shadow-xl shadow-purple-500/25">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>
        <div className="space-y-2">
          <h1 className="text-5xl font-extrabold text-white">404</h1>
          <h2 className="text-lg font-bold text-slate-200">Page Not Found</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            The page you are trying to access does not exist or may have been moved.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-gradient text-white text-xs font-semibold shadow-lg shadow-purple-500/20"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
      </div>
    </div>
  );
}

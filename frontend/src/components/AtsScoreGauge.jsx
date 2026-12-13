export default function AtsScoreGauge({ score = 0, size = 180, strokeWidth = 14, label = "Overall ATS Score" }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 80) return { stroke: "#10B981", text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", label: "Strong ATS Match" };
    if (s >= 65) return { stroke: "#3B82F6", text: "text-electric-400", bg: "bg-electric-500/10", border: "border-electric-500/30", label: "Good Candidate Profile" };
    if (s >= 50) return { stroke: "#F59E0B", text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", label: "Moderate Keyword Depth" };
    return { stroke: "#F43F5E", text: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/30", label: "Needs ATS Optimization" };
  };

  const style = getColor(score);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background Track Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active Progress Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={style.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            style={{ transition: "stroke-dashoffset 1s ease-in-out" }}
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`text-4xl font-extrabold tracking-tight ${style.text}`}>
            {score}
            <span className="text-xl font-medium text-slate-400">/100</span>
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mt-1">
            ATS Score
          </span>
        </div>
      </div>

      <div className={`mt-3 px-3 py-1 rounded-full border text-xs font-semibold ${style.bg} ${style.text} ${style.border}`}>
        {style.label}
      </div>
    </div>
  );
}

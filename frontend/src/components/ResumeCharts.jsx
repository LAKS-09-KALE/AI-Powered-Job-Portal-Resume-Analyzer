import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from "recharts";

export function SectionRadarChart({ sectionScores = {} }) {
  const data = [
    { section: "Contact", score: sectionScores.contact || 0, fullMark: 100 },
    { section: "Summary", score: sectionScores.summary || 0, fullMark: 100 },
    { section: "Experience", score: sectionScores.experience || 0, fullMark: 100 },
    { section: "Education", score: sectionScores.education || 0, fullMark: 100 },
    { section: "Skills", score: sectionScores.skills || 0, fullMark: 100 },
    { section: "Formatting", score: sectionScores.formatting || 0, fullMark: 100 }
  ];

  return (
    <div className="w-full h-64 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="rgba(255, 255, 255, 0.15)" />
          <PolarAngleAxis
            dataKey="section"
            tick={{ fill: "#94A3B8", fontSize: 11, fontWeight: 500 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            stroke="rgba(255, 255, 255, 0.1)"
            tick={false}
          />
          <Radar
            name="Section ATS Score"
            dataKey="score"
            stroke="#8B5CF6"
            fill="#8B5CF6"
            fillOpacity={0.35}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SectionBarBreakdown({ sectionScores = {} }) {
  const data = [
    { name: "Contact", score: sectionScores.contact || 0, color: "#3B82F6" },
    { name: "Summary", score: sectionScores.summary || 0, color: "#8B5CF6" },
    { name: "Experience", score: sectionScores.experience || 0, color: "#10B981" },
    { name: "Education", score: sectionScores.education || 0, color: "#06B6D4" },
    { name: "Skills", score: sectionScores.skills || 0, color: "#F59E0B" },
    { name: "Format", score: sectionScores.formatting || 0, color: "#EC4899" }
  ];

  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
          <XAxis type="number" domain={[0, 100]} stroke="#64748B" tick={{ fontSize: 10 }} />
          <YAxis dataKey="name" type="category" stroke="#94A3B8" tick={{ fontSize: 11 }} width={70} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0F172A",
              borderColor: "#334155",
              borderRadius: "0.5rem",
              color: "#F8FAFC",
              fontSize: "12px"
            }}
            formatter={(value) => [`${value}%`, "Completeness"]}
          />
          <Bar dataKey="score" radius={[0, 6, 6, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}


const TECHNICAL_SKILLS = [
  "HTML", "CSS", "JavaScript", "TypeScript",
  "React", "Next.js", "Angular", "Vue",
  "Node.js", "Express.js", "MongoDB", "MySQL",
  "PostgreSQL", "Python", "Java", "C++", "C",
  "PHP", "Django", "Flask", "Spring Boot",
  "MERN", "MEAN", "REST API", "GraphQL",
  "Git", "GitHub", "Docker", "Kubernetes",
  "AWS", "Azure", "Firebase", "Machine Learning",
  "Deep Learning", "Artificial Intelligence",
  "Data Science", "Data Analysis", "Power BI",
  "Tableau", "Excel", "TensorFlow", "PyTorch",
  "Scikit-learn", "Pandas", "NumPy",
  "Cyber Security", "Networking", "Linux",
  "Bootstrap", "Tailwind CSS", "Figma",
  "Redis", "Postman", "Jest", "Cypress"
];

const SOFT_SKILLS = [
  "Communication",
  "Leadership",
  "Teamwork",
  "Problem Solving",
  "Critical Thinking",
  "Time Management",
  "Adaptability",
  "Creativity",
  "Decision Making",
  "Collaboration",
  "Project Management",
  "Analytical Skills"
];

const ACTION_VERBS = [
  "developed", "designed", "created", "implemented",
  "managed", "built", "improved", "optimized",
  "analyzed", "delivered", "deployed", "tested",
  "integrated", "automated", "led", "maintained"
];

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const containsPhrase = (text, phrase) => {
  const pattern = new RegExp(
    `(^|[^a-zA-Z0-9+#.])${escapeRegex(phrase)}(?=$|[^a-zA-Z0-9+#.])`,
    "i"
  );

  return pattern.test(text);
};

// Extract skills from resume
const extractSkills = (text, skillList) => {
  return skillList.filter((skill) => containsPhrase(text, skill));
};

// Count words
const countWords = (text) => {
  return text.trim().split(/\s+/).filter(Boolean).length;
};

// Calculate section scores
const calculateSectionScores = (text, wordCount) => {
  const lowerText = text.toLowerCase();

  const hasEmail = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(text);
  const hasPhone = /(\+?\d[\d\s()-]{7,}\d)/.test(text);

  const hasSummary =
    /summary|objective|profile|about me/i.test(text);

  const hasExperience =
    /experience|employment|work history|internship/i.test(text);

  const hasEducation =
    /education|qualification|academic|university|college/i.test(text);

  const hasSkills =
    /skills|technical skills|technologies|competencies/i.test(text);

  const actionVerbCount = ACTION_VERBS.filter((verb) =>
    new RegExp(`\\b${verb}\\b`, "i").test(lowerText)
  ).length;

  return {
    contact: (hasEmail ? 50 : 0) + (hasPhone ? 50 : 0),

    summary: hasSummary ? 85 : 20,

    skills: hasSkills ? 90 : 30,

    experience: hasExperience
      ? Math.min(100, 55 + actionVerbCount * 5)
      : 25,

    education: hasEducation ? 90 : 20,

    formatting:
      wordCount >= 150 && wordCount <= 1000
        ? 90
        : wordCount >= 80
        ? 65
        : 35
  };
};

// Overall ATS score
const calculateOverallScore = (sectionScores) => {
  const weights = {
    contact: 0.15,
    summary: 0.10,
    skills: 0.25,
    experience: 0.25,
    education: 0.15,
    formatting: 0.10
  };

  let score = 0;

  Object.keys(weights).forEach((key) => {
    score += sectionScores[key] * weights[key];
  });

  return Math.round(score);
};

// Compare resume skills with job description
const compareJobSkills = (resumeSkills, jobDescription) => {
  if (!jobDescription || !jobDescription.trim()) {
    return {
      matchedSkills: [],
      missingSkills: [],
      jobCompatibilityScore: 0
    };
  }

  const requiredSkills = extractSkills(
    jobDescription,
    TECHNICAL_SKILLS
  );

  const matchedSkills = requiredSkills.filter((skill) =>
    resumeSkills.includes(skill)
  );

  const missingSkills = requiredSkills.filter(
    (skill) => !resumeSkills.includes(skill)
  );

  const compatibility =
    requiredSkills.length === 0
      ? 0
      : Math.round(
          (matchedSkills.length / requiredSkills.length) * 100
        );

  return {
    matchedSkills,
    missingSkills,
    jobCompatibilityScore: compatibility
  };
};

// Generate strengths
const generateStrengths = (
  technicalSkills,
  softSkills,
  sectionScores,
  wordCount
) => {
  const strengths = [];

  if (technicalSkills.length >= 5) {
    strengths.push(
      "Good technical skill coverage in the resume."
    );
  }

  if (softSkills.length >= 3) {
    strengths.push(
      "Multiple important soft skills are mentioned."
    );
  }

  if (sectionScores.contact === 100) {
    strengths.push(
      "Contact information includes both email and phone number."
    );
  }

  if (sectionScores.experience >= 60) {
    strengths.push(
      "Work experience or internship details are present."
    );
  }

  if (sectionScores.education >= 80) {
    strengths.push(
      "Education details are clearly mentioned."
    );
  }

  if (wordCount >= 150 && wordCount <= 1000) {
    strengths.push(
      "Resume has a reasonable text length."
    );
  }

  if (strengths.length === 0) {
    strengths.push(
      "Resume text was successfully extracted and analyzed."
    );
  }

  return strengths;
};

// Generate weaknesses
const generateWeaknesses = (
  technicalSkills,
  sectionScores,
  missingSkills
) => {
  const weaknesses = [];

  if (sectionScores.contact < 100) {
    weaknesses.push(
      "Complete contact information is missing."
    );
  }

  if (sectionScores.summary < 50) {
    weaknesses.push(
      "Add a professional summary or career objective."
    );
  }

  if (sectionScores.skills < 50 || technicalSkills.length < 3) {
    weaknesses.push(
      "Add more relevant technical skills."
    );
  }

  if (sectionScores.experience < 50) {
    weaknesses.push(
      "Add projects, internships or practical experience."
    );
  }

  if (sectionScores.education < 50) {
    weaknesses.push(
      "Education details are missing or incomplete."
    );
  }

  if (missingSkills.length > 0) {
    weaknesses.push(
      "Some skills required by the target job are missing."
    );
  }

  return weaknesses;
};

// Generate improvement suggestions
const generateSuggestions = (
  weaknesses,
  missingSkills,
  sectionScores
) => {
  const suggestions = [];

  if (sectionScores.contact < 100) {
    suggestions.push(
      "Include a valid email address and phone number."
    );
  }

  if (sectionScores.summary < 50) {
    suggestions.push(
      "Write a short professional summary highlighting your career goals."
    );
  }

  if (sectionScores.skills < 50) {
    suggestions.push(
      "Create a separate technical skills section."
    );
  }

  if (sectionScores.experience < 50) {
    suggestions.push(
      "Add academic projects, internships and practical work."
    );
  }

  if (sectionScores.education < 50) {
    suggestions.push(
      "Mention your degree, college, passing year and academic details."
    );
  }

  if (missingSkills.length > 0) {
    suggestions.push(
      `Consider learning and demonstrating these job-related skills: ${missingSkills.join(", ")}.`
    );
  }

  suggestions.push(
    "Use clear headings and simple formatting for better ATS readability."
  );

  suggestions.push(
    "Use measurable achievements wherever possible."
  );

  return suggestions;
};

// Main Resume Analysis Function
const analyzeResumeText = (
  rawText,
  jobDescription = "",
  targetJobTitle = ""
) => {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Valid resume text is required.");
  }

  const text = rawText.trim();

  if (text.length < 50) {
    throw new Error(
      "Resume text is too short for analysis."
    );
  }

  const wordCount = countWords(text);

  const technicalSkills = extractSkills(
    text,
    TECHNICAL_SKILLS
  );

  const softSkills = extractSkills(
    text,
    SOFT_SKILLS
  );

  const sectionScores = calculateSectionScores(
    text,
    wordCount
  );

  const overallScore = calculateOverallScore(
    sectionScores
  );

  const jobComparison = compareJobSkills(
    technicalSkills,
    jobDescription
  );

  const strengths = generateStrengths(
    technicalSkills,
    softSkills,
    sectionScores,
    wordCount
  );

  const weaknesses = generateWeaknesses(
    technicalSkills,
    sectionScores,
    jobComparison.missingSkills
  );

  const suggestions = generateSuggestions(
    weaknesses,
    jobComparison.missingSkills,
    sectionScores
  );

  return {
    overallScore,
    wordCount,

    sectionScores,

    skills: {
      technical: technicalSkills,
      soft: softSkills
    },

    matchedSkills: jobComparison.matchedSkills,
    missingSkills: jobComparison.missingSkills,

    jobCompatibilityScore:
      jobComparison.jobCompatibilityScore,

    strengths,
    weaknesses,
    suggestions,

    targetJobTitle: targetJobTitle || "",

    isAiGenerated: false
  };
};

module.exports = {
  analyzeResumeText,
  extractSkills,
  calculateOverallScore
};

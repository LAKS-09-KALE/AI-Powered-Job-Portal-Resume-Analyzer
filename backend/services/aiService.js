
const { analyzeResumeText } = require("./atsScoringEngine");

// Analyze resume using local ATS engine
const analyzeResumeWithAi = async (
  resumeText,
  jobDescription = "",
  targetJobTitle = ""
) => {
  try {
    if (!resumeText || typeof resumeText !== "string") {
      throw new Error("Valid resume text is required.");
    }

    const cleanedText = resumeText.trim();

    if (cleanedText.length < 50) {
      throw new Error("Resume text is too short to analyze.");
    }

    if (typeof jobDescription !== "string") {
      throw new Error("Invalid job description.");
    }

    if (typeof targetJobTitle !== "string") {
      throw new Error("Invalid target job title.");
    }

    // Run local ATS analysis
    const analysis = await analyzeResumeText(
      cleanedText,
      jobDescription.trim(),
      targetJobTitle.trim()
    );

    if (!analysis || typeof analysis !== "object") {
      throw new Error("ATS analysis failed.");
    }

    return {
      ...analysis,
      isAiGenerated: false,
      notice:
        "Resume analyzed successfully using the local rule-based ATS engine. No external AI API was used.",
    };
  } catch (error) {
    console.error("AI Service Error:", error.message);
    throw error;
  }
};

module.exports = {
  analyzeResumeWithAi,
};

const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");

const API = "http://localhost:5000/api";

async function runVerification() {
  console.log("=================================================");
  console.log("🧪 STARTING FULL-STACK SYSTEM VERIFICATION SUITE");
  console.log("=================================================");

  try {
    // 1. Health Check
    console.log("\n1. Testing Health Check...");
    const health = await axios.get(`${API}/health`);
    console.log("✅ Health Status:", health.data.status, "DB:", health.data.database);

    // 2. Authentication: Seeker Login
    console.log("\n2. Testing Job Seeker Login...");
    const seekerLogin = await axios.post(`${API}/auth/login`, {
      email: "seeker@example.com",
      password: "Password123!"
    });
    const seekerToken = seekerLogin.data.token;
    console.log("✅ Seeker Logged in:", seekerLogin.data.user.name, "| Role:", seekerLogin.data.user.role);

    // 3. Authentication: Recruiter Login
    console.log("\n3. Testing Recruiter Login...");
    const recruiterLogin = await axios.post(`${API}/auth/login`, {
      email: "recruiter@techcorp.com",
      password: "Password123!"
    });
    const recruiterToken = recruiterLogin.data.token;
    console.log("✅ Recruiter Logged in:", recruiterLogin.data.user.name, "| Role:", recruiterLogin.data.user.role);

    // 4. Authentication: Admin Login
    console.log("\n4. Testing Admin Login...");
    const adminLogin = await axios.post(`${API}/auth/login`, {
      email: "admin@aijobportal.com",
      password: "Password123!"
    });
    const adminToken = adminLogin.data.token;
    console.log("✅ Admin Logged in:", adminLogin.data.user.name, "| Role:", adminLogin.data.user.role);

    // 5. Jobs: Get Jobs with filters
    console.log("\n5. Testing Job Listings API...");
    const jobsRes = await axios.get(`${API}/jobs?search=react&limit=5`);
    console.log("✅ Jobs Found:", jobsRes.data.jobs.length, "Total:", jobsRes.data.totalJobs);
    const sampleJob = jobsRes.data.jobs[0];
    console.log("   Sample Job Title:", sampleJob.title, "Company:", sampleJob.company);

    // 6. External Jobs: Remotive & Arbeitnow
    console.log("\n6. Testing External Jobs API...");
    const extRes = await axios.get(`${API}/external-jobs?limit=5`);
    console.log("✅ External Jobs Received:", extRes.data.jobs.length, "Providers:", extRes.data.sourceProviders);
    console.log("   Sample External Job:", extRes.data.jobs[0]?.title, "via", extRes.data.jobs[0]?.source);

    // 7. Resume Analyzer with in-memory buffer (No saved PDF on disk)
    console.log("\n7. Testing ATS Resume Analyzer Engine...");
    const sampleResumeText = `ALEX MORGAN
alex@example.com | +1 555-0199 | github.com/alex-morgan | Seattle, WA
PROFESSIONAL SUMMARY
Senior Full Stack MERN Developer with 4+ years experience designing reactive single-page applications and high-throughput Node.js microservices.
EXPERIENCE
Full Stack Engineer - Nexus Labs (2022 - Present)
- Engineered REST APIs using Node.js, Express, and MongoDB, improving response latency by 35%.
- Developed responsive dashboard interfaces with React, Tailwind CSS, and Redux.
EDUCATION
Bachelor of Technology in Computer Science (2018 - 2022)
TECHNICAL SKILLS
JavaScript, TypeScript, React, Node.js, Express, MongoDB, REST APIs, Git, Tailwind CSS`;

    const form = new FormData();
    form.append("resume", Buffer.from(sampleResumeText), {
      filename: "test-resume.txt",
      contentType: "text/plain"
    });
    form.append("targetJobTitle", "Senior MERN Stack Engineer");
    form.append("jobDescription", "Looking for React, Node.js, Express, MongoDB, Docker, AWS, TypeScript and REST APIs.");

    const resumeRes = await axios.post(`${API}/resume/analyze`, form, {
      headers: {
        ...form.getHeaders(),
        Authorization: `Bearer ${seekerToken}`
      }
    });

    console.log("✅ ATS Resume Analysis Completed!");
    console.log("   Overall ATS Score:", resumeRes.data.analysis.overallScore, "/ 100");
    console.log("   Job Compatibility:", resumeRes.data.analysis.jobCompatibilityScore, "%");
    console.log("   Technical Skills Extracted:", resumeRes.data.analysis.skills.technical.length);
    console.log("   Missing Skills Detected:", resumeRes.data.analysis.missingSkills);
    console.log("   Strengths Identified:", resumeRes.data.analysis.strengths.length);
    console.log("   Suggestions Generated:", resumeRes.data.analysis.suggestions.length);

    // 8. Admin: Platform Stats
    console.log("\n8. Testing Admin Stats API...");
    const statsRes = await axios.get(`${API}/admin/stats`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log("✅ Admin Stats Received:");
    console.log("   Total Users:", statsRes.data.stats.totalUsers);
    console.log("   Total Jobs:", statsRes.data.stats.totalJobs);
    console.log("   Total Applications:", statsRes.data.stats.totalApplications);
    console.log("   Total Resumes Analyzed:", statsRes.data.stats.totalResumesAnalyzed);

    console.log("\n=================================================");
    console.log("🎉 ALL INTEGRATION TESTS PASSED WITH 100% SUCCESS!");
    console.log("=================================================");
    process.exit(0);
  } catch (err) {
    console.error("❌ Test verification failed:", err.response?.data || err.message);
    process.exit(1);
  }
}

// Start backend server internally for the test
const app = require("./server");
const server = app.listen(5000, () => {
  console.log("Test server running on port 5000...");
  setTimeout(runVerification, 1000);
});

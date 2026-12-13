const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const ResumeAnalysis = require("../models/ResumeAnalysis");
const SavedJob = require("../models/SavedJob");

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ai_job_portal";
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Job.deleteMany({}),
      Application.deleteMany({}),
      ResumeAnalysis.deleteMany({}),
      SavedJob.deleteMany({})
    ]);
    console.log("Cleared existing collections.");

    // Ensure uploads directory exists and is clean
    const uploadsDir = path.join(__dirname, "../uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // 1. Seed Users
    const adminUser = await User.create({
      name: "Platform Administrator",
      email: "admin@aijobportal.com",
      password: "Password123!",
      role: "admin",
      headline: "AI Job Portal Super Admin & Security Officer",
      location: "San Francisco, CA"
    });

    const recruiterUser = await User.create({
      name: "Sarah Jenkins",
      email: "recruiter@techcorp.com",
      password: "Password123!",
      role: "recruiter",
      headline: "Senior Technical Talent Partner @ TechCorp Innovations",
      companyName: "TechCorp Innovations",
      companyWebsite: "https://techcorp.example.com",
      location: "Austin, TX",
      phone: "+1 (555) 234-5678"
    });

    const recruiter2 = await User.create({
      name: "David Chen",
      email: "david@neuralflow.ai",
      password: "Password123!",
      role: "recruiter",
      headline: "Head of Engineering Hiring @ NeuralFlow AI",
      companyName: "NeuralFlow AI",
      companyWebsite: "https://neuralflow.example.ai",
      location: "New York, NY"
    });

    const seekerUser = await User.create({
      name: "Alex Morgan",
      email: "seeker@example.com",
      password: "Password123!",
      role: "jobseeker",
      headline: "Full Stack MERN Developer | React & Node.js Specialist",
      bio: "Passionate Full Stack Developer with 3+ years building responsive web apps using React, Node.js, Express, and MongoDB. Enthusiastic about clean architecture and AI integration.",
      phone: "+1 (555) 987-6543",
      location: "Seattle, WA",
      skills: ["JavaScript", "TypeScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "REST APIs", "Git"],
      resumeUrl: "",
      resumeOriginalName: "",
      resumeUploadedAt: null,
      experience: [
        {
          title: "Full Stack Web Developer",
          company: "Nexus Software Labs",
          location: "Remote",
          startDate: "Jan 2023",
          endDate: "Present",
          current: true,
          description: "Engineered scalable RESTful microservices in Node.js and Express. Built reactive client dashboards with React 18 and Tailwind CSS, increasing page load speeds by 38%."
        },
        {
          title: "Junior Frontend Engineer",
          company: "CodeCraft Studios",
          location: "Seattle, WA",
          startDate: "Jun 2021",
          endDate: "Dec 2022",
          current: false,
          description: "Implemented responsive web layouts, integrated third-party payment gateways, and wrote comprehensive unit tests using Jest."
        }
      ],
      education: [
        {
          institution: "State University of Technology",
          degree: "Bachelor of Technology (B.Tech)",
          fieldOfStudy: "Computer Science and Engineering",
          startYear: "2018",
          endYear: "2022"
        }
      ]
    });

    console.log("Users created successfully (Admin, 2 Recruiters, Job Seeker).");

    // 2. Seed Jobs
    const jobs = await Job.create([
      {
        title: "Senior MERN Stack Engineer",
        company: "TechCorp Innovations",
        recruiter: recruiterUser._id,
        location: "Remote / USA",
        workplaceType: "Remote",
        jobType: "Full-time",
        experienceLevel: "Senior Level",
        salaryMin: 110000,
        salaryMax: 145000,
        currency: "USD",
        description: "TechCorp is seeking an exceptional Senior MERN Stack Engineer to lead our core recruitment platform squad. You will design, develop, and deploy enterprise-grade web applications utilizing React, Node.js, and high-performance MongoDB clusters.",
        requirements: "5+ years of production experience with React, Node.js, Express, MongoDB. Strong grasp of asynchronous programming, JWT security, Docker containerization, and AWS deployment.",
        skillsRequired: ["React", "Node.js", "MongoDB", "Express", "TypeScript", "Docker", "AWS", "REST APIs"],
        status: "active",
        views: 142
      },
      {
        title: "Frontend UI/UX Developer (React & Tailwind)",
        company: "TechCorp Innovations",
        recruiter: recruiterUser._id,
        location: "Austin, TX",
        workplaceType: "Hybrid",
        jobType: "Full-time",
        experienceLevel: "Mid Level",
        salaryMin: 85000,
        salaryMax: 115000,
        currency: "USD",
        description: "Join our user experience team crafting intuitive, glassmorphic interfaces for our B2B SaaS platform. You'll collaborate directly with product designers to implement smooth animations, responsive dashboards, and reusable design components.",
        requirements: "3+ years specializing in modern React (v18+), Tailwind CSS, State Management (Redux/Zustand), Lucide Icons, and accessible web standards (WCAG 2.1).",
        skillsRequired: ["React", "Tailwind CSS", "JavaScript", "HTML5", "CSS3", "Figma", "Responsive Design"],
        status: "active",
        views: 89
      },
      {
        title: "AI / ML Solutions Engineer",
        company: "NeuralFlow AI",
        recruiter: recruiter2._id,
        location: "New York, NY",
        workplaceType: "Remote",
        jobType: "Full-time",
        experienceLevel: "Mid Level",
        salaryMin: 120000,
        salaryMax: 165000,
        currency: "USD",
        description: "NeuralFlow builds next-generation AI workflows for document intelligence. We are hiring an engineer to integrate large language models (LLMs), semantic search, and intelligent resume parsers into our microservice ecosystem.",
        requirements: "Proficiency with Python, PyTorch, LangChain, Hugging Face, or OpenAI/Gemini APIs. Experience with Node.js or FastAPI backend integration is a huge plus.",
        skillsRequired: ["Python", "Machine Learning", "LLMs", "LangChain", "Node.js", "FastAPI", "Vector DB"],
        status: "active",
        views: 215
      },
      {
        title: "Cloud DevOps & Platform Engineer",
        company: "NeuralFlow AI",
        recruiter: recruiter2._id,
        location: "Remote / Worldwide",
        workplaceType: "Remote",
        jobType: "Full-time",
        experienceLevel: "Senior Level",
        salaryMin: 125000,
        salaryMax: 160000,
        currency: "USD",
        description: "Scale our multi-region Kubernetes clusters on AWS and Google Cloud. Build automated CI/CD pipelines, optimize database performance, and ensure zero-downtime deployments.",
        requirements: "Proven track record with Kubernetes (EKS/GKE), Terraform, GitHub Actions, Docker, Linux administration, and Prometheus/Grafana observability.",
        skillsRequired: ["Kubernetes", "Docker", "AWS", "Terraform", "CI/CD", "Linux", "Git"],
        status: "active",
        views: 74
      },
      {
        title: "Backend API Developer (Node.js & MongoDB)",
        company: "TechCorp Innovations",
        recruiter: recruiterUser._id,
        location: "Austin, TX",
        workplaceType: "On-site",
        jobType: "Full-time",
        experienceLevel: "Mid Level",
        salaryMin: 90000,
        salaryMax: 120000,
        currency: "USD",
        description: "Focus on resilient database schema design, indexing strategies, rate limiting, and RESTful API microservices powering millions of queries every month.",
        requirements: "Solid proficiency with Node.js, Express, MongoDB aggregation pipelines, Redis caching, and unit testing with Jest.",
        skillsRequired: ["Node.js", "Express", "MongoDB", "Redis", "REST APIs", "Jest"],
        status: "active",
        views: 110
      },
      {
        title: "Frontend Engineering Intern",
        company: "TechCorp Innovations",
        recruiter: recruiterUser._id,
        location: "Remote",
        workplaceType: "Remote",
        jobType: "Internship",
        experienceLevel: "Entry Level",
        salaryMin: 35000,
        salaryMax: 48000,
        currency: "USD",
        description: "Great opportunity for recent CSE graduates or final year B.Tech students looking for hands-on experience in building modern web interfaces with React and Tailwind CSS.",
        requirements: "Strong understanding of JavaScript ES6+, HTML5, CSS3, and React basics. Passion for writing clean, documented code and learning from senior mentors.",
        skillsRequired: ["JavaScript", "React", "HTML5", "CSS3", "Git"],
        status: "active",
        views: 340
      }
    ]);

    console.log(`Created ${jobs.length} realistic tech job listings.`);

    // 3. Seed Saved Job for candidate
    await SavedJob.create({
      user: seekerUser._id,
      job: jobs[1]._id // Frontend UI/UX Developer
    });

    console.log("Seeded bookmarked job for seeker.");
    console.log("=========================================================");
    console.log("🎉 DATABASE SEEDING COMPLETED (NO PDFS INSERTED)!");
    console.log("---------------------------------------------------------");
    console.log("Demo Credentials:");
    console.log("👑 Admin:     admin@aijobportal.com     / Password123!");
    console.log("💼 Recruiter: recruiter@techcorp.com    / Password123!");
    console.log("💼 Recruiter: david@neuralflow.ai       / Password123!");
    console.log("👨‍💻 Seeker:    seeker@example.com        / Password123!");
    console.log("=========================================================");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedDatabase();

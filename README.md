# AI-Powered Job Portal & ATS Resume Analyzer (MERN Stack)

[![Node.js](https://img.shields.io/badge/Node.js-v20%2B-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v5.x-lightgrey.svg)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-v18-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-v6-purple.svg)](https://vitejs.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%2F%20Local-brightgreen.svg)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v3.4-38bdf8.svg)](https://tailwindcss.com/)

A comprehensive, production-grade **AI-Powered Job Portal and ATS Resume Analyzer** built with the **MERN Stack** (MongoDB, Express.js, React, Node.js) for an academic B.Tech Computer Science and Engineering Minor Project.

---

## 🚀 Key Features

### 1. Dual-Engine AI & Transparent ATS Resume Analyzer
- **Deterministic 0–100 ATS Scoring Engine**: No random numbers. Evaluates Section Completeness (Contact, Summary, Experience, Education, Skills, Formatting), Technical Keyword Density, Action Verbs, and Quantified Achievements.
- **300+ CS Taxonomy Match**: Recognizes programming languages, frontend/backend frameworks, databases, DevOps tools, and AI/ML libraries.
- **Job Description Gap Analysis**: Paste a target job description to compute direct TF-IDF/Jaccard cosine similarity, detect missing keywords in red, and generate personalized recommendations.
- **Visual Analytics**: Interactive circular ATS gauge and **Recharts Radar & Bar Charts** visualizing section-by-section breakdown.
- **Generative AI Integration**: Ready for Google Gemini or OpenAI via `.env`, with an automatic, graceful local fallback if offline or without API keys.

### 2. Complete Recruiter Dashboard & Job Management
- **Role-Based Portals**: Distinct dashboards for Job Seekers, Recruiters, and Admins.
- **Full Job Lifecycle**: Recruiters can post, edit, close, and delete job openings.
- **Candidate Pipeline Tracker**: Review applicants per job with **automatic ATS match scores** calculated upon application, download original candidate PDF resumes, and update statuses (*Pending* → *Under Review* → *Shortlisted* → *Rejected* → *Accepted*).

### 3. Job Seeker Experience
- **Interactive Job Search**: Filter openings by keyword, location, job type (*Full-time, Part-time, Internship*), workplace (*Remote, Hybrid, On-site*), and salary range.
- **1-Click Application**: Apply using your saved profile resume or upload a fresh tailored PDF resume.
- **Live Application Tracking**: Dedicated "My Applications" view tracking review stages and recruiter notes.
- **Bookmarking**: Save jobs for later review.

### 4. External Job Feeds Integration
- Fetches real-time remote tech opportunities directly from **Remotive API** and **Arbeitnow API**.
- Includes in-memory 15-minute caching to optimize performance and prevent rate limiting.
- Clear partner attribution and direct redirect to genuine company applications.

### 5. Admin Dashboard & Supervision
- System analytics: Total users, seekers, recruiters, job postings, applications, and resumes parsed.
- User Management: Search users, toggle role permissions (*jobseeker* ⇄ *recruiter* ⇄ *admin*), and cascade delete test accounts.
- API Health Status monitoring endpoint at `/api/health`.

### 6. Postman Collection with Automated Tokens
- Ready-to-import Postman Collection & Environment with pre-configured endpoints and test scripts that **automatically capture and inject the JWT Bearer token** upon login.

---

## ⚡ Quick Start & Execution

### Prerequisites
- **Node.js** v18+ or v20+
- **MongoDB** running locally on default port `27017` or a MongoDB Atlas URI

---

### Step 1: Backend Setup

```powershell
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Verify/Create .env file (pre-configured with defaults)
# MONGO_URI=mongodb://127.0.0.1:27017/ai_job_portal
# JWT_SECRET=supersecret_jwt_key_ai_job_portal_2026_cse_project
# PORT=5000

# Seed the database with verified demo accounts and sample jobs
npm run seed

# Start the backend development server
npm run dev
```

*Backend REST API will run at **http://localhost:5000***  
*Health Check: **http://localhost:5000/api/health***

---

### Step 2: Frontend Setup

Open a second terminal window:

```powershell
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```

*Frontend Web Application will run at **http://localhost:5173***

---

## 🔑 Demo Credentials (1-Click Ready)

On the **Login page**, click the **⚡ Quick 1-Click Demo Evaluation Logins** buttons to sign in instantly without typing:

| Role | Email | Password | Access / Dashboard |
| :--- | :--- | :--- | :--- |
| **👑 Admin** | `admin@aijobportal.com` | `Password123!` | `/admin/dashboard` (Platform stats & users) |
| **💼 Recruiter** | `recruiter@techcorp.com` | `Password123!` | `/recruiter/dashboard` (Manage jobs & applicants) |
| **💼 Recruiter 2** | `david@neuralflow.ai` | `Password123!` | `/recruiter/dashboard` (AI company postings) |
| **👨‍💻 Job Seeker** | `seeker@example.com` | `Password123!` | `/dashboard` (My applications, ATS analyzer) |

---

## 📮 Postman Collection API Testing

The project includes pre-configured collection and environment files in the `postman/` directory:

1. Open **Postman**.
2. Click **Import** (top left).
3. Import both files:
   - `postman/AI_Job_Portal_Collection.json`
   - `postman/AI_Job_Portal_Environment.json`
4. Select the **AI Job Portal Environment** in the top-right environment selector.
5. In the **1. Authentication** folder, execute **Login (Job Seeker / Recruiter / Admin)**.
   - The test script will **automatically save the JWT token** into your environment variable `{{token}}`.
6. All subsequent requests (Create Job, Submit Application, ATS Resume Analysis, Admin Stats) will automatically authenticate using `{{token}}`.

### API Overview Table

| Category | Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Public | Register Job Seeker or Recruiter |
| **Auth** | `POST` | `/api/auth/login` | Public | Sign in and receive JWT token |
| **Auth** | `GET` | `/api/auth/me` | Protected | Get profile of logged-in user |
| **Auth** | `PUT` | `/api/auth/profile` | Protected | Update profile, bio, and skills |
| **Auth** | `POST` | `/api/auth/upload-resume` | Protected | Save default PDF resume to profile |
| **Jobs** | `GET` | `/api/jobs` | Public | Search and filter jobs with pagination |
| **Jobs** | `GET` | `/api/jobs/:id` | Public | View specific job details & increment views |
| **Jobs** | `POST` | `/api/jobs` | Recruiter/Admin | Publish a new job vacancy |
| **Jobs** | `PUT` | `/api/jobs/:id` | Recruiter/Admin | Edit an existing job vacancy |
| **Jobs** | `DELETE` | `/api/jobs/:id` | Recruiter/Admin | Delete job and its applications |
| **Jobs** | `POST` | `/api/jobs/:id/save` | Protected | Bookmark/save a job |
| **Jobs** | `GET` | `/api/jobs/saved/all` | Protected | View all saved bookmarked jobs |
| **External** | `GET` | `/api/external-jobs` | Public | Live remote jobs from Remotive & Arbeitnow |
| **Resume** | `POST` | `/api/resume/analyze` | Protected | Upload PDF for ATS score & skills diagnostics |
| **Resume** | `GET` | `/api/resume/history` | Protected | View past ATS analysis reports |
| **Resume** | `GET` | `/api/resume/:id` | Protected | Fetch specific ATS analysis details |
| **Applications** | `POST` | `/api/applications` | Job Seeker | Apply to job with instant ATS match score |
| **Applications** | `GET` | `/api/applications/my` | Job Seeker | View my submitted applications & statuses |
| **Applications** | `GET` | `/api/applications/recruiter` | Recruiter/Admin | View all candidates across my jobs |
| **Applications** | `GET` | `/api/applications/job/:jobId` | Recruiter/Admin | View applicants for a specific job |
| **Applications** | `PATCH` | `/api/applications/:id/status` | Recruiter/Admin | Update candidate status (Shortlist/Reject) |
| **Admin** | `GET` | `/api/admin/stats` | Admin | Total platform metrics & status breakdowns |
| **Admin** | `GET` | `/api/admin/users` | Admin | Manage users directory & change roles |
| **Health** | `GET` | `/api/health` | Public | System and database uptime status |

---

## 📁 Directory Structure

```text
ai-job-portal/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection & pooling
│   ├── controllers/
│   │   ├── adminController.js       # Admin stats & user moderation
│   │   ├── applicationController.js # Job application & recruiter reviews
│   │   ├── authController.js        # Authentication & profile management
│   │   ├── externalJobController.js # External remote job endpoints
│   │   ├── jobController.js         # Job CRUD & bookmarking
│   │   └── resumeController.js      # PDF upload & ATS diagnostics
│   ├── middleware/
│   │   ├── authMiddleware.js        # JWT verify & role-based authorize()
│   │   ├── errorMiddleware.js       # Centralized JSON error handler
│   │   └── uploadMiddleware.js      # Multer PDF filter & size validation
│   ├── models/
│   │   ├── Application.js           # Application model with unique compound index
│   │   ├── Company.js               # Recruiter company profiles
│   │   ├── Job.js                   # Job postings with text indexes
│   │   ├── ResumeAnalysis.js        # Persistent ATS diagnostic reports
│   │   ├── SavedJob.js              # User job bookmarks
│   │   └── User.js                  # User schema with bcrypt password hashing
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── authRoutes.js
│   │   ├── externalJobRoutes.js
│   │   ├── jobRoutes.js
│   │   └── resumeRoutes.js
│   ├── seed/
│   │   └── seedData.js              # Realistic seed data script
│   ├── services/
│   │   ├── aiService.js             # Gemini/OpenAI hook with local fallback
│   │   ├── atsScoringEngine.js      # Deterministic 100-pt ATS & CS taxonomy
│   │   ├── externalJobService.js    # Remotive/Arbeitnow fetcher & cache
│   │   └── resumeParser.js          # PDF buffer text extraction (pdf-parse)
│   ├── uploads/                     # Storage for candidate PDF resumes
│   ├── .env                         # Server environment variables
│   ├── .env.example
│   ├── package.json
│   └── server.js                    # Express application entrypoint
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AtsScoreGauge.jsx    # Animated circular SVG score meter
│   │   │   ├── Footer.jsx           # Modern branding & tech stack links
│   │   │   ├── JobCard.jsx          # Glassmorphic job card with tags & bookmarks
│   │   │   ├── Navbar.jsx           # Responsive topbar with user dropdown
│   │   │   ├── ProtectedRoute.jsx   # Role-based route authorization guard
│   │   │   ├── ResumeCharts.jsx     # Recharts Radar and Bar charts
│   │   │   └── Sidebar.jsx          # Dashboard drawer navigation
│   │   ├── context/
│   │   │   ├── AuthContext.jsx      # Global authentication & user state
│   │   │   └── ThemeContext.jsx     # Dark & light theme switching
│   │   ├── pages/
│   │   │   ├── AboutPage.jsx        # Project specifications & ATS formula
│   │   │   ├── AdminDashboardPage.jsx # Platform metrics & user table
│   │   │   ├── ApplicationsPage.jsx # Candidate application timeline
│   │   │   ├── ContactPage.jsx      # Support form & FAQ accordion
│   │   │   ├── FindJobsPage.jsx     # Dual search & multi-criteria filters
│   │   │   ├── HomePage.jsx         # Hero, stats, featured jobs & ATS preview
│   │   │   ├── JobDetailsPage.jsx   # Full requirements & interactive apply modal
│   │   │   ├── LoginPage.jsx        # Form with 1-click evaluation logins
│   │   │   ├── NotFoundPage.jsx     # 404 page
│   │   │   ├── ProfilePage.jsx      # Profile details & default resume manager
│   │   │   ├── RecruiterDashboardPage.jsx # Candidate pipeline & status controls
│   │   │   ├── RecruiterJobsPage.jsx # Job vacancy CRUD & applicant inspection
│   │   │   ├── RegisterPage.jsx     # Seeker vs recruiter registration
│   │   │   ├── ResumeAnalyzerPage.jsx # PDF upload, ATS score, & skill diagnostics
│   │   │   └── SeekerDashboardPage.jsx # Profile readiness, applications & saved
│   │   ├── services/
│   │   │   ├── adminService.js
│   │   │   ├── api.js               # Axios instance with Bearer interceptor
│   │   │   ├── applicationService.js
│   │   │   ├── externalJobService.js
│   │   │   ├── jobService.js
│   │   │   └── resumeService.js
│   │   ├── App.jsx                  # Main router and route definitions
│   │   ├── main.jsx                 # React root DOM mount
│   │   └── style.css                # Tailwind directives & glassmorphic classes
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── package.json
│
├── postman/
│   ├── AI_Job_Portal_Collection.json   # Full Postman Collection with test scripts
│   └── AI_Job_Portal_Environment.json  # Postman Environment with {{baseUrl}}
└── README.md
```

---

## 🔒 Security & Privacy Implementation
- **Password Protection**: Salted password hashing with `bcryptjs` (cost factor 10).
- **JWT Authorization**: Secure JSON Web Tokens with 7-day expiration and automated revocation check.
- **Upload Validation**: Restricts uploads strictly to PDF (`application/pdf`) and enforces a 5MB size limit via Multer.
- **Rate Limiting**: Protects sensitive `/api/auth` endpoints against brute-force attacks via `express-rate-limit`.
- **Role Guards**: Prevents privilege escalation; only recruiters and admins can post jobs or review applicants.

---

## 🎓 Academic Minor Project Details
- **Project**: AI-Powered Job Portal & ATS Resume Analyzer
- **Program**: B.Tech Computer Science and Engineering
- **Architecture**: MERN Stack (MongoDB, Express, React, Node.js) with Dual AI/Rule-based ATS Scorer

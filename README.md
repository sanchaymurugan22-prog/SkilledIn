# SkilledIn — Empowering Every Career, Intelligently

## App Description

**SkilledIn** is a cutting-edge, AI-powered career development and job marketplace web application built to serve as an intelligent digital career partner. Designed with ambition and empathy at its core, SkilledIn bridges the gap between job seekers and recruiters through a seamless, technology-first experience.

Whether you are a fresh graduate trying to break into the industry, an experienced professional eyeing your next big move, or a recruiter hunting for top-tier verified talent — SkilledIn offers a comprehensive, intelligent ecosystem for career empowerment. Powered by state-of-the-art Large Language Models, real-time news, AI resume analysis, and multi-stage identity verification, SkilledIn is not just a job portal. It is your lifelong career intelligence platform.

---

## App Features

### 🤖 SkilledIn AI Career Advisor (AI Chatbot)

* **Personal Career Intelligence:** Powered by DeepSeek R1 via NVIDIA NIM API, the AI Chatbot acts as a smart career advisor that understands your resume evaluation context and provides personalized guidance.
* **Context-Aware Conversations:** Each chat session is tied to a specific resume evaluation, maintaining per-evaluation conversation histories stored in localStorage.
* **Multi-Evaluation Chat Switching:** Users can switch between past evaluation records and continue contextually relevant conversations for each role.
* **Actionable Career Guidance:** Ask the AI to generate mock interview questions, suggest ATS improvements, identify skill gaps, recommend courses, or assess your role-fit score — all in natural language.
* **Real-Time Typing Indicators:** Animated typing dots give a natural, human-like conversational feel during AI response generation.

### 🛡️ AI-Powered Identity & Resume Verification (SeekerVerification)

* **3-Stage Verification Pipeline:** A structured multi-step identity verification system covering Basic Identity, Educational Documents, and Additional Information.
* **AI Candidate Photo Verification:** Uses DeepSeek AI Vision via NVIDIA API to verify that the uploaded photo contains a single, clear, front-facing human face — preventing fraud and catfishing.
* **AI Government ID Verification:** Automatically validates uploaded government IDs (Aadhaar, PAN, Passport, Driver's License) for authenticity, completeness, and text legibility using DeepSeek Vision AI.
* **AI Marksheet / Degree Verification:** Educational marksheets and degree certificates are verified by AI to confirm the document type, institution details, and grade legibility.
* **Email OTP Authentication:** A one-time password sent via email service confirms the user's email ownership as part of secure multi-factor verification.
* **LinkedIn & GitHub Profile Linking:** Optional professional social profiles can be submitted for richer candidate credibility.
* **Verified Badge System:** Successfully verified candidates receive a prominent "SkilledIn Verified" badge displayed across the platform.
* **Firestore Persistence:** All verification states and documents are saved securely in Firebase Cloud Firestore under the user's profile document.

### 💼 Smart Job Finder (FindJob)

* **Intelligent Job-Match AI:** Paste any job description and the AI analyzes your resume against it, returning a detailed compatibility match report including skill alignment, gap analysis, and a fit percentage score.
* **Structured Job Listings:** Browse curated job listings across multiple countries (India, USA, UK, Canada, Germany, Singapore) with Country → State → City location hierarchy navigation.
* **Currency-Aware Salary Display:** Job salary ranges are automatically displayed in the correct local currency based on the selected country (₹ INR, $ USD, £ GBP, € EUR, etc.).
* **Advanced Job Filters:** Filter by Work Mode (On-site, Remote, Hybrid), Experience Level, Job Type (Full-time, Part-time, Contract), and location.
* **Application Tracking:** Apply directly to jobs through the platform and track submission status with application confirmation flows.

### 📊 Know Your Value (Resume Evaluator)

* **AI-Powered ATS Resume Evaluation:** Upload your resume (PDF, DOCX, or image) and let DeepSeek AI parse, evaluate, and generate a comprehensive ATS compatibility score.
* **Tesseract OCR + PDF.js Extraction:** Multi-format resume text extraction using PDF.js for PDF documents and Tesseract.js OCR for image-based resumes.
* **Resume Validation Before Parsing:** A preliminary AI check ensures the uploaded document is actually a resume before deeper evaluation begins.
* **Skill-by-Skill Quiz Testing:** The AI generates targeted MCQ quizzes to actively test the candidate's knowledge of each skill listed on their resume, with scored results.
* **Evaluation History Timeline:** Full history of all past resume evaluations stored per user, with per-evaluation ATS scores, skill breakdowns, and AI recommendations.
* **Evaluation-to-Chat Bridge:** Any evaluation record can be seamlessly loaded into the AI Career Advisor chat for follow-up conversations.
* **Firestore Cloud Save:** Evaluation records are automatically persisted to Firestore for cross-device access.

### 🧠 Interview Hacks (AI Interview Preparation)

* **Role-Specific Interview Intelligence:** Input a target job role (e.g., "Senior Full Stack AI Developer") and receive a comprehensive, AI-curated interview preparation package.
* **Categorized Interview Questions:** Questions are organized across key areas — Technical Fundamentals, System Design, Behavioral, and Domain-Specific categories.
* **"Load More" Question Generation:** Extend the question bank on-demand by requesting additional AI-generated interview questions in real time.
* **AI Mock Interviewer Chatbot:** A dedicated mock interview chatbot within the module simulates a real technical interviewer, asking follow-up questions and evaluating user responses.
* **Past Interview Practice Sessions:** Browse and review all previous mock interview sessions with the AI, each preserved as a unique session with complete transcript.
* **Copy-to-Clipboard:** One-click copy button for every interview question for easy flashcard export or note-taking.
* **Audio Read-Aloud:** Questions can be read aloud via TTS for ears-free interview practice.

### 🗺️ Job Preparation (Career Roadmap Generator)

* **Dynamic AI Career Roadmap:** Enter your target job role and receive a fully AI-generated, phase-by-phase career roadmap from foundations to mastery.
* **Sequential Phase Unlock System:** Phases unlock progressively as users complete earlier stages, creating a gamified, structured learning journey.
* **Phase Completion Modals:** Interactive success pop-ups celebrate each phase completion and guide users to the next milestone.
* **Phased Skill Breakdown:** Each roadmap phase contains granular skill nodes, recommended tools, learning resources, and time estimates.
* **Role Quick Picks:** Popular preset role pills (Senior Full Stack AI Developer, Cloud DevOps Architect, Data Science Lead, etc.) allow instant one-click roadmap generation.

### 📚 Learn Skill (AI Course Generator with Certification)

* **On-Demand AI Course Creation:** Type any skill or technology (e.g., "Kubernetes & Cloud Infrastructure") and receive a fully structured, multi-module course generated in real time by DeepSeek AI.
* **Rich Course Modules:** Each course includes detailed learning objectives, content, practical exercises, and linked resources per module.
* **In-Built Module Quiz Assessment:** After completing modules, take an AI-generated MCQ quiz to assess knowledge retention.
* **Downloadable SkilledIn Certificate:** Pass the quiz and receive a beautifully designed, personalized SkilledIn certification with your name, skill, score, and date — downloadable as an image.
* **Module Completion Tracking:** Progress is tracked per module per course, displayed as a visual completion bar.
* **Curated Preset Skill Library:** Quick-select from 10 curated skill paths spanning Web Dev, AI/ML, Cloud, Mobile, Data, and Cybersecurity.

### 💬 Let's Discuss (Community Discussion Forum)

* **Career Community Space:** A rich peer-to-peer discussion forum where job seekers, engineers, and professionals share insights, experiences, and career advice.
* **Threaded Replies with Sub-Replies:** Nested discussion threads support direct replies and contextual sub-replies, fostering structured community conversations.
* **Like & Engagement System:** Posts and replies can be liked, with live like count updates reflecting community engagement.
* **Topic Filtering & Search:** Filter discussions by category (System Design, DSA, Interview Prep, AI & LLM, Salary, Freshers) or search across all threads.
* **New Post Creation:** Users can create new discussion posts with a title, detailed content, and topic category.
* **Pre-Seeded Content:** 20 rich, realistic community discussion threads come pre-loaded to give the forum a vibrant, active community feel from day one.

### 📰 Breaking News (Tech & Career News Feed)

* **Live RSS News Aggregation:** Fetches real-time technology and career news from 11 curated RSS feeds including TechCrunch, Hacker News, The Hindu Tech, Economic Times, Livemint, Moneycontrol, and Hugging Face Blog.
* **AI-Filtered News Pipeline:** A strict dual-filter system — exclusion keywords (crime, violence, non-tech) and inclusion keywords (AI, jobs, tech, startups) — ensures only pure tech and career news is shown.
* **Bookmarking System:** Save interesting articles to a personal bookmarks collection for later reading.
* **Share Articles:** Native Web Share API integration for sharing news articles to any platform.
* **Category Filters:** Browse news by categories — All, Artificial Intelligence, Jobs & Hiring, Startups, Tech Giants, and Security.
* **External Article Links:** Each card includes a direct external link to read the full article on the original source.

### 🔐 Dual-Role Authentication System

* **Job Seeker Portal:** Full-featured career dashboard with resume tools, job search, AI coaching, community forum, and news.
* **Recruiter Portal:** Dedicated recruiter experience with talent scouting tools and profile management.
* **Role-Based Routing:** On login, users are automatically detected as Job Seekers or Recruiters and routed to the appropriate portal.
* **Firebase Authentication:** Secure Email/Password registration and sign-in backed by Firebase Auth with session persistence.
* **Remember Me:** Browser-local session persistence option for uninterrupted workflows.
* **Account Deletion:** Secure account removal that wipes Firestore profile documents, Firebase Auth user, and all localStorage data.

### 🌟 Recruiter Portal

* **Recruiter Dashboard:** Dedicated homepage for recruiters with talent sourcing stats and candidate browsing tools.
* **Recruiter Profile Management:** Full recruiter profile editor with company details, designation, hiring focus, and contact information.

### 👤 Seeker Profile Management

* **Comprehensive Profile Editor:** Manage name, email, phone, location, college, skills, bio, LinkedIn, GitHub, and portfolio link.
* **Resume Upload & Storage:** Upload and preview the primary resume file directly on the profile page.
* **Verification Badge Integration:** The verified status badge is prominently displayed on the profile card.
* **Firestore Profile Sync:** All profile edits auto-save to Firebase Firestore with real-time feedback.

### 🎬 Animated Splash Screen

* **Brand Splash Experience:** A rich animated splash screen introduces the SkilledIn brand with logo reveal, tagline animation, and ambient glow effects before routing users to login.

---

## Full Tech Stack & Technical Details

### ⚛️ Frontend Framework & Architecture

* **React (v18.2):** Core UI library powering all component-based, stateful, and reactive user interfaces across the application.
* **JSX:** XML-like template syntax for composing all React component trees with readable, declarative UI definitions.
* **Single Page Application (SPA):** Entire application runs in one HTML document with page transitions managed via programmatic `window.history` pushState/replaceState API — no Router library needed.
* **Browser History API:** Custom hash-based navigation system manages forward/back browser button behavior for all views and sub-views seamlessly.
* **React Hooks:** Extensive use of `useState`, `useEffect`, and `useRef` for state management, side effects, and DOM references.

### ⚡ Build Tooling & Performance

* **Vite (v5.1.6):** Next-generation frontend build tool providing near-instant cold starts, lightning-fast Hot Module Replacement (HMR), and optimized production builds via Rollup.
* **Vite Custom Server Plugins:** `vite.config.js` contains advanced custom dev-server middleware implementing a full Node.js-based RSS news aggregator and AI proxy endpoints — all running inline in the dev server.
* **Rollup Manual Chunking:** Production builds are strategically code-split into `vendor-react`, `vendor-firebase`, and `vendor-misc` chunks for efficient browser caching and minimal initial load time.

### ☁️ Backend, Database & Cloud Infrastructure

* **Firebase Authentication (v12.16.0):** Secure, token-based identity management with Email/Password sign-up and sign-in, multi-session persistence options, and user profile management.
* **Firebase Cloud Firestore (v12.16.0):** Scalable, real-time NoSQL cloud database storing user profiles (jobseekers & recruiters collections), resume evaluation histories, and verification documents.
* **Firebase Hosting:** Production deployment on Firebase's global CDN with automatic SSL certificate management, single-page application URL rewrite rules, and zero-downtime deployments.
* **Firebase Analytics:** Passive usage analytics integrated and initialized conditionally based on browser support.

### 🧠 Artificial Intelligence & Language Models

* **DeepSeek R1 (deepseek-ai/deepseek-r1):** Primary reasoning LLM used for resume ATS evaluation, career roadmap generation, interview question generation, course content creation, and AI chatbot responses.
* **NVIDIA Llama 3.1 Nemotron 70B (nvidia/llama-3.1-nemotron-70b-instruct):** Secondary fallback model ensuring near-100% API availability even under primary model quota or rate-limit constraints.
* **NVIDIA NIM API (High-Performance Inference):** All LLM calls are routed through NVIDIA's NIM inference platform (`https://integrate.api.nvidia.com/v1/`), delivering fast, scalable AI responses.
* **Multi-Model Fallback Architecture:** The AI service layer (`aiResumeService.js`) automatically retries across both primary and fallback models and across both proxy and direct API endpoints — guaranteeing maximum resilience.
* **DeepSeek Vision AI (aiVerificationService.js):** Multimodal vision model API calls used for AI-powered document verification of candidate photos, government IDs, and educational marksheets.

### 📄 Document Processing

* **PDF.js (cdnjs, v3.11.174):** Extracts raw text content from PDF-format resumes page-by-page for further AI processing.
* **Tesseract.js (v7.0.0):** OCR engine for extracting text from image-format resumes (JPG, PNG, WEBP), enabling evaluation for candidates who only have scanned documents.
* **Multi-Format Resume Support:** PDF, DOCX, and image resumes are all handled through a unified text extraction pipeline.

### 📡 Data & APIs

* **RSS Feed Aggregation (rss-parser v3.13.0):** Parses 11 live RSS feeds from major tech and career news sources directly in the Vite dev server middleware at `/api/news`.
* **Express.js (v5.2.1):** Minimal Node.js HTTP framework used inside the Vite plugin server for handling API proxy routes.
* **NVIDIA API Proxy:** Vite server proxies AI API calls through `/api/nvidia/v1/` to bypass CORS restrictions in local development.
* **2Factor SMS API (2factor v1.0.6):** SMS gateway integration for OTP delivery as part of the multi-factor identity verification flow.
* **Email OTP Service:** Custom email service (`emailService.js`) handles OTP generation and delivery for email verification during candidate onboarding.

### 💅 Styling & UI Design

* **Vanilla CSS3:** All styling written in pure custom CSS (`App.css`, `index.css`) with no CSS frameworks — giving complete control over design tokens and visual language.
* **Glassmorphism Design System:** Consistent visual language using frosted-glass cards (`backdrop-filter: blur()`), subtle transparency layers, and glowing ambient blobs.
* **Ambient Background Lighting:** Three animated gradient blobs (`blob-1`, `blob-2`, `blob-3`) provide a dynamic, living ambient background glow across the entire app.
* **CSS Keyframe Animations:** Smooth entrance animations, pulse effects, floating elements, and loading spinners for a polished, professional feel.
* **Custom Scrollbars:** Styled webkit scrollbars matching the app's blue gradient palette for a fully immersive UI.
* **Fully Responsive Layout:** Flexbox and CSS Grid ensure all views adapt correctly across desktop, tablet, and mobile screen sizes.
* **Lucide React Icons (v0.344.0):** Consistent, lightweight SVG icon library providing 50+ icons used throughout the application UI.

### 🛠️ Developer Tools & Version Control

* **Git & GitHub:** Distributed version control with source code hosted at [github.com/sanchaymurugan22-prog/SkilledIn](https://github.com/sanchaymurugan22-prog/SkilledIn).
* **Firebase CLI (firebase-tools):** Manages Firestore security rules, indexes, and production deployment pipeline to Firebase Hosting.
* **Node.js & npm:** JavaScript runtime and package management environment for all development tooling and dependency management.
* **Vite Environment Variables (`.env.local`):** Secure API key management using Vite's `import.meta.env` system, keeping secrets out of version control.
* **ESLint & @vitejs/plugin-react:** Code quality enforcement and React fast-refresh optimizations during active development.

---

## Project Structure

```
SkilledIn/
├── src/
│   ├── App.jsx                    # Root component — Auth state, routing, role detection
│   ├── main.jsx                   # React DOM entry point
│   ├── firebase.js                # Firebase initialization & exported utilities
│   ├── splash_screen.jsx          # Animated brand splash screen
│   ├── login_page.jsx             # Email/Password login form with Firebase Auth
│   ├── signup_page.jsx            # Registration form with role selection
│   ├── jobseeker_main.jsx         # Job Seeker dashboard shell & navigation
│   ├── recruiter_main.jsx         # Recruiter portal dashboard
│   ├── seeker_profile.jsx         # Job Seeker profile editor
│   ├── recruiter_profile.jsx      # Recruiter profile editor
│   ├── seeker_verification.jsx    # 3-Stage AI identity verification wizard
│   ├── ai_chatbot.jsx             # AI Career Advisor chatbot
│   ├── find_job.jsx               # Smart job finder with AI job-match analysis
│   ├── know_value.jsx             # AI resume evaluator with ATS scoring
│   ├── interview_hack.jsx         # AI interview preparation & mock interviewer
│   ├── job_preparation.jsx        # Career roadmap generator
│   ├── learn_skill.jsx            # AI course generator with certification
│   ├── lets_discuss.jsx           # Community discussion forum
│   ├── breaking_news.jsx          # Live tech & career news feed
│   ├── api_news_controller.cjs    # Node.js RSS news aggregator controller
│   ├── index.css                  # Global CSS design system & ambient effects
│   ├── services/
│   │   ├── aiResumeService.js     # Core AI service — DeepSeek/NVIDIA API calls
│   │   ├── aiVerificationService.js # AI Vision document verification service
│   │   ├── emailService.js        # Email OTP delivery service
│   │   └── smsService.js          # SMS OTP delivery via 2Factor API
│   └── utils/
│       └── userCleanup.js         # Utility for clearing deleted user data
├── public/                        # Static assets
├── vite.config.js                 # Vite config with custom dev server, AI proxy & RSS middleware
├── firebase.json                  # Firebase Hosting & rules configuration
├── firestore.rules                # Firestore database security rules
├── .env.local                     # Environment variables (API keys — not committed)
├── package.json                   # Project dependencies & npm scripts
└── index.html                     # Root HTML entry point
```

---

## Getting Started

### Prerequisites

* Node.js (v18 or higher)
* npm (v9 or higher)
* A Firebase project with Authentication and Firestore enabled
* NVIDIA NIM API key (for AI features)

### Installation

```bash
# Clone the repository
git clone https://github.com/sanchaymurugan22-prog/SkilledIn.git

# Navigate to the project directory
cd SkilledIn

# Install all dependencies
npm install
```

### Environment Setup

Create a `.env.local` file in the project root and populate it with your keys:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_NVIDIA_API_KEY=your_nvidia_nim_api_key
```

### Running Locally

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

### Deploying to Firebase Hosting

```bash
firebase deploy
```

---

## Live Demo

🌐 **[https://skilled-in.web.app](https://skilled-in.web.app)**

---

## License

This project is proprietary and all rights are reserved by the author.

---

*Built with ❤️ by Sanchay Murugan*

<div align="center">

# 💼 SkilledIn
### *Empowering Every Career, Intelligently*

**AI-Powered Career Development & Intelligent Talent Acquisition Platform**

[![Firebase](https://img.shields.io/badge/Firebase-FF6F00?style=for-the-badge&logo=firebase&logoColor=white)](https://firebase.google.com/)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![NVIDIA NIM](https://img.shields.io/badge/NVIDIA_NIM-AI-76B900?style=for-the-badge&logo=nvidia&logoColor=white)](https://build.nvidia.com/)
[![DeepSeek](https://img.shields.io/badge/DeepSeek-R1-4F46E5?style=for-the-badge)](https://deepseek.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)](https://github.com/sanchaymurugan22-prog/SkilledIn)

🌐 **Live Demo:** [https://skilled-in.web.app](https://skilled-in.web.app)

</div>

---

## 📖 App Description

**SkilledIn** is a cutting-edge, AI-powered career development and intelligent talent acquisition web application that serves as the definitive digital career partner — for both sides of the hiring table.

Built on a foundation of large language models, multimodal AI vision, real-time cloud infrastructure, and a richly designed glassmorphism UI, SkilledIn delivers two fully distinct, purpose-built portals under a single intelligent platform:

- 🎓 **Job Seeker Portal** — A comprehensive career intelligence hub helping candidates evaluate their resumes with AI, prepare for interviews, discover jobs, learn new skills, earn certifications, and connect with a career community.
- 🏢 **Recruiter Portal** — A powerful talent acquisition workspace where recruiters can post jobs, manage applications, and let AI automatically rank and evaluate every applicant's resume against the job requirements — so the best candidates rise to the top instantly.

Whether you're a fresh graduate breaking into the industry, a seasoned professional targeting your next leap, or a talent manager hunting for verified top-tier candidates — SkilledIn is your lifelong career intelligence engine.

---

## 🚀 App Features

---

### 🎓 JOB SEEKER PORTAL

---

### 🤖 SkilledIn AI Career Advisor (AI Chatbot)

* **Personal Career Intelligence Engine:** Powered by **DeepSeek R1** via NVIDIA NIM API — the AI Chatbot functions as an always-on career advisor that deeply understands each candidate's specific resume evaluation context and provides hyper-personalized guidance.
* **Evaluation-Aware Context:** Every conversation is contextually anchored to a specific resume evaluation record — the AI knows your ATS score, skills, desired role, and gaps before you even ask your first question.
* **Multi-Evaluation History Switching:** Users maintain separate, persistent chat histories per evaluation record and can switch between past evaluations to continue role-specific conversations.
* **Actionable Career Guidance:** Natural language interactions to generate mock interview questions, request ATS improvement strategies, identify critical skill gaps, suggest targeted courses, create sample resume bullet points, or calculate a role-fit compatibility score.
* **Conversation Persistence:** Full chat history is stored in localStorage per evaluation context — conversations survive page refreshes and browser restarts.
* **Real-Time Typing Indicators:** Animated "AI is thinking..." typing dots simulate natural human-like response pacing during AI generation.
* **Initial Context Briefing:** On first open, the AI greets the user with a complete summary of their evaluation results (ATS score, desired role, skills tested) to immediately ground the conversation.

---

### 🛡️ AI-Powered Identity & Resume Verification

* **3-Stage Structured Verification Pipeline:** A wizard-style multi-step identity verification flow organized into three comprehensive stages:
  - **Stage 1 — Basic & Identity:** Full name, email OTP verification, candidate selfie photo, and government ID validation.
  - **Stage 2 — Educational:** Academic marksheet and degree certificate upload and AI validation.
  - **Stage 3 — Additional:** LinkedIn profile, GitHub profile, and supplementary document submission.
* **AI Candidate Photo Verification (DeepSeek Vision):** Uploads the candidate's selfie to the DeepSeek V4 Pro multimodal vision model via NVIDIA API. The AI verifies the photo contains a single, clearly visible, front-facing human face — rejecting group photos, cartoons, blurry images, or ID-style headshots.
* **Canvas Pixel Analysis — Skin Tone & Face Detection:** A secondary client-side analysis layer uses the HTML5 Canvas API to inspect pixel-level skin tone ratios and facial region density in the center bounding box of the uploaded image — providing local pre-screening before the AI vision call.
* **Tesseract OCR — Document Text Extraction:** Before sending government ID images to the AI, Tesseract.js OCR extracts all readable text from the uploaded document image for ground-truth text comparison.
* **AI Government ID Verification (DeepSeek Vision):** Validates uploaded government IDs (Aadhaar, PAN Card, Passport, Driver's License) — checking document authenticity, clarity, name field presence, and text legibility using the DeepSeek V4 Pro vision model.
* **AI Marksheet / Degree Verification (DeepSeek Vision):** Academic marksheets and degree certificates are inspected by AI to confirm document type, institution name, student name field, grade/score visibility, and overall legibility.
* **Email OTP Multi-Factor Authentication:** A time-sensitive one-time password is sent to the candidate's registered email via the email service, confirming email ownership as part of the verification chain.
* **LinkedIn & GitHub Profile Linking:** Optional professional social profiles (LinkedIn URL, GitHub URL) can be submitted as additional authenticity signals during Stage 3 of verification.
* **SkilledIn Verified Badge System:** Candidates who complete all verification stages receive a prominent animated "✅ SkilledIn Verified" badge displayed on their profile card, dashboard, and visible to recruiters.
* **Firestore Cloud Persistence:** Verification status, uploaded document previews, OTP state, and full verification metadata are saved to Firebase Cloud Firestore under each user's profile document.

---

### 💼 Smart Job Finder

* **Intelligent AI Job-Match Analysis:** Paste any real job description alongside your uploaded resume and the AI performs a deep compatibility analysis — returning a structured report with skill alignment score, gap analysis, missing qualifications, and a final candidate fit percentage.
* **Multi-Country Job Listings:** Browse curated job listings spanning 6 major job markets — **India, USA, UK, Canada, Germany, and Singapore** — with a full three-tier Country → State → City location hierarchy for precise filtering.
* **Currency-Aware Salary Display:** Salary ranges are automatically presented in the correct local currency per country — ₹ INR for India, $ USD for USA, £ GBP for UK, € EUR for Germany, CA$ for Canada, S$ for Singapore.
* **Advanced Multi-Axis Filters:**
  - Work Mode: On-site / Remote / Hybrid
  - Experience Level: Fresher / Junior / Mid / Senior / Lead
  - Job Type: Full-time / Part-time / Contract / Internship
  - Location: Country → State → City cascade
* **Direct Application Flow:** Apply to listed jobs directly through the platform with a structured application submission form and real-time confirmation UI.
* **Application Status Tracking:** View submission status and application history per job listing.

---

### 📊 Know Your Value (AI Resume Evaluator)

* **AI-Powered ATS Resume Scoring:** Upload your resume in any format and DeepSeek R1 parses it end-to-end, evaluating it against Applicant Tracking System criteria and generating a comprehensive percentage-based ATS compatibility score.
* **PDF.js Multi-Page Text Extraction:** PDF resume files are processed page-by-page using PDF.js (v3.11.174), extracting clean, structured text from all resume sections regardless of PDF formatting complexity.
* **Tesseract.js OCR for Image Resumes:** Image-format resumes (JPG, PNG, WEBP) are processed through Tesseract.js for full OCR text extraction before AI evaluation — ensuring candidates with scanned resumes are never left out.
* **Binary PDF Fallback Extractor:** If PDF.js fails on a malformed PDF, a binary byte-stream reader falls back to extracting printable ASCII characters from the raw PDF buffer.
* **AI Pre-Validation Gate:** Before deep evaluation, a fast preliminary AI call confirms the uploaded document is genuinely a resume — rejecting non-resume files (IDs, random documents) with a clear error message.
* **AI Resume Content Parser:** DeepSeek R1 extracts structured data from resume text — parsing candidate name, skills list, experience sections, education, certifications, projects, and career objectives.
* **Skill-by-Skill Quiz Testing:** For each skill listed on the resume, the AI generates a targeted 3-question multiple choice quiz — actively testing actual candidate knowledge depth for each claimed skill, with individual skill scores.
* **Full Evaluation Report:**
  - Overall ATS Score (%)
  - Per-skill tested scores (X/Y marks, percentage)
  - Strengths and keyword match analysis
  - Identified weaknesses and missing keywords
  - Personalized AI recommendations
  - Action items ranked by priority
* **Evaluation History Timeline:** Complete history of all past resume evaluations stored per user, presented as a reverse-chronological timeline with timestamps, role names, and ATS scores.
* **Evaluation-to-Chat Bridge:** One click loads any evaluation record directly into the AI Career Advisor chatbot as the active conversation context for seamless follow-up coaching.
* **Firestore Auto-Save:** Every completed evaluation is automatically persisted to Firebase Firestore, enabling cross-device access to evaluation history.

---

### 🧠 Interview Hacks (AI Interview Preparation)

* **Role-Specific Interview Intelligence:** Enter any target job role (e.g., "Senior Full Stack AI Developer") and receive a comprehensive AI-curated interview preparation package tailored exactly to that role's industry expectations.
* **Categorized Question Bank:** AI-generated questions are organized across four key assessment dimensions:
  - Technical Fundamentals (Core CS / language-specific)
  - System Design (Architecture, scalability, trade-offs)
  - Behavioral (STAR method scenarios, leadership, conflict)
  - Domain-Specific (Role-specific tools, frameworks, concepts)
* **Extend Question Bank On-Demand:** A "Load More Questions" button triggers a new AI request to generate additional role-specific questions, building a virtually unlimited practice bank.
* **AI Mock Interviewer Chatbot:** A dedicated live mock interview chatbot embedded within the module simulates a real senior technical interviewer — asking follow-up questions, probing deeper on answers, and evaluating user responses with structured feedback.
* **Full Session Persistence:** Every mock interview session is saved as a unique timestamped record with a complete conversation transcript, permanently accessible from the Past Interviews panel.
* **Past Practice Session Browser:** Browse and reload all previous mock interview sessions — each preserving the complete question set and conversation thread for review and continued practice.
* **Session-Based Chat Context:** The mock interviewer maintains full conversation context within each session, enabling natural multi-turn interview simulations.
* **One-Click Copy:** Every interview question features an instant copy-to-clipboard button for flashcard creation, Notion notes, or Anki imports.
* **Audio Read-Aloud (TTS):** Questions can be read aloud using the browser's Text-to-Speech API for fully hands-free interview practice — ideal for commute or gym prep.

---

### 🗺️ Job Preparation (AI Career Roadmap Generator)

* **Dynamic Phase-by-Phase Roadmap:** Enter any target job role and DeepSeek R1 generates a complete, structured career roadmap — from absolute foundations through to expert-level mastery, broken into logical sequential phases.
* **Gamified Sequential Phase Unlock:** Each roadmap phase is locked until the previous phase is marked complete — creating a structured, progressive learning journey with clear milestones.
* **Phase Completion Celebrations:** A modal pop-up celebrates each completed phase with personalized congratulations and seamlessly unlocks the next roadmap phase.
* **Rich Phase Detail Cards:** Each roadmap phase contains:
  - Phase name and learning objective
  - Granular skill nodes and sub-topics
  - Recommended tools and technologies
  - Suggested learning resources and time estimates
* **Role Quick-Pick Presets:** Six popular preset role chips (Senior Full Stack AI Developer, Senior AI & LLM Engineer, Cloud DevOps Architect, Data Science Lead, Cybersecurity Lead, Senior iOS Swift Engineer) allow instant one-click roadmap generation — no typing needed.

---

### 📚 Learn Skill (AI Course Generator with Certification)

* **On-Demand Full Course Generation:** Type any skill, technology, or topic (e.g., "Kubernetes & Cloud Infrastructure" or "Machine Learning & AI Fine-Tuning") and receive a fully structured, multi-module course generated entirely by DeepSeek R1.
* **Rich Structured Course Modules:** Each generated course contains:
  - Detailed module learning objectives
  - Comprehensive module content (theory + practical)
  - Hands-on exercises and real-world use cases
  - Curated external learning resource links per module
* **Interactive Module Completion Tracking:** Check off each module as complete with a visual progress bar that updates in real time showing course completion percentage.
* **Built-In MCQ Assessment Quiz:** After completing all course modules, take an AI-generated multiple-choice quiz to formally assess knowledge retention — with instant scoring on submission.
* **Downloadable SkilledIn Certification:** Score above the passing threshold on the quiz and receive a beautifully styled, personalized SkilledIn certification card — featuring your name, skill title, final score, issue date, and SkilledIn branding — downloadable as an image file.
* **10 Curated Preset Skill Paths:** Quick-start cards for the most in-demand skills:
  - 🐍 Python Full Stack
  - ⚛️ Next.js 15 & React 19 Full-Stack
  - 🧠 Mastering LLM Agents & Vector DBs
  - ☁️ Kubernetes & Cloud Infrastructure
  - 📊 SQL, Snowflake & Big Data Pipeline
  - 🛡️ Cybersecurity & Ethical Hacking
  - 🚀 Java Enterprise & Spring Boot
  - 📱 Flutter & React Native Mobile App
  - 🌐 DevOps, Docker & CI/CD Pipelines
  - 📈 Machine Learning & AI Model Fine-Tuning

---

### 💬 Let's Discuss (Community Career Forum)

* **Thriving Career Community:** A peer-to-peer discussion forum where job seekers, engineers, AI researchers, and career professionals exchange insights, interview experiences, salary data, and career advice.
* **Nested Threaded Discussions:** Full multi-level reply threading — users can reply directly to any discussion post, and reply to any existing reply — enabling deep, contextual community conversations.
* **Reaction & Engagement System:** Every post and reply can be liked with a real-time like counter update, reflecting true community engagement signals.
* **Smart Search & Category Filtering:** Filter the forum across 6 topic categories:
  - System Design
  - Data Structures & Algorithms (DSA)
  - Interview Prep
  - AI & LLM Engineering
  - Salary & Negotiation
  - Freshers & Entry-Level
* **Full-Text Search:** Live search across all discussion titles and content with instant results filtering.
* **New Post Creation Modal:** Users can create new discussion threads by entering a title, detailed post content, and selecting a topic category — all through a clean inline modal.
* **Pre-Seeded 20 Rich Discussions:** Twenty realistic, high-quality seed discussions are pre-loaded covering modern career topics (LLM system design, MERN interview prep, salary negotiation, AI engineering, DevOps cloud) — ensuring the forum feels active and valuable from day one.

---

### 📰 Breaking News (Live Tech & Career News Feed)

* **Real-Time RSS News Aggregation:** Aggregates and displays live articles from 11 curated technology and career RSS feeds, fetched and filtered by the custom Vite dev server middleware at `/api/news`:
  - The Hindu Tech
  - Indian Express Tech & Jobs
  - India Today Tech
  - Economic Times Tech & Jobs
  - Moneycontrol Tech
  - Livemint Tech
  - TechCrunch
  - Hacker News (Y Combinator)
  - Hugging Face Blog
* **Dual-Layer AI News Filter:**
  - **Exclusion filter:** Hard-blocks 30+ crime, violence, and non-tech keywords — no negative news ever appears.
  - **Inclusion filter:** Requires at least one of 60+ tech/career keywords — only pure technology and career news passes through.
* **Source Credibility Prioritization:** Articles from known tech-focused sources (TechCrunch, Hacker News, Hugging Face) are fast-tracked through the filter for guaranteed tech relevance.
* **Article Bookmarking:** Save any article to a persistent personal bookmarks collection for later reading.
* **Native Share API:** Share any news article to any platform (WhatsApp, Twitter, LinkedIn, email) using the browser's native Web Share API.
* **Category Browsing:** Browse news by topic — All, Artificial Intelligence, Jobs & Hiring, Startups, Tech Giants, and Cybersecurity.
* **External Article Deep Links:** Every card features a direct link to the full article on its original source website.

---

### 🔐 Authentication & Session Management

* **Role Selection at Signup:** Users declare their role (Job Seeker or Recruiter) at registration — instantly routing them to the correct experience and Firestore collection.
* **Firebase Email/Password Authentication:** Secure credential management with email and password — registration, sign-in, and session management backed by Firebase Auth's tokenized identity system.
* **Role-Based Auto-Routing:** On every login, SkilledIn auto-detects the user's role from Firestore (`jobseekers` or `recruiters` collection) and navigates them to the correct portal.
* **LocalStorage Backup Layer:** User profile data is simultaneously persisted in localStorage as a resilient fallback — ensuring the app is functional even under temporary Firestore connectivity issues.
* **Remember Me Persistence:** Browser-local session persistence option using Firebase `browserLocalPersistence` keeps users signed in across browser sessions without re-authentication.
* **Password Visibility Toggle:** Inline show/hide password toggle on both login and signup forms for user convenience.
* **Comprehensive Error Handling:** User-friendly error messages for all authentication failure states (email already in use, weak password, invalid email, wrong credentials).
* **Secure Account Deletion:** The complete account deletion flow wipes all traces — Firestore `jobseekers` or `recruiters` document, Firebase Auth user record, and all associated localStorage entries — leaving zero data residue.

---

### 🌟 RECRUITER PORTAL

---

### 📋 Job Posting & Management

* **Post New Job Listings:** Recruiters can create and publish detailed job postings directly from the Talent Sourcing Portal — specifying job title, required skills, experience level, work mode, location, salary range, and full job description.
* **Active Job Listings Dashboard:** A centralized view of all active job postings with real-time applicant count per listing, posting date, and status indicators.
* **Edit & Manage Postings:** Recruiters can update job descriptions, close filled positions, or extend posting deadlines directly from the recruiter dashboard.

---

### 👥 Applicant Management & AI Candidate Ranking

* **Unified Applicant Pool per Job:** Every job posting has its own dedicated applicant pool — all candidates who applied to a specific role are visible in one organized panel.
* **AI-Powered Applicant Ranking Engine:** SkilledIn's AI automatically evaluates and scores every applicant's resume against the specific job description. The ranking engine assesses candidates across multiple weighted parameters:
  - **ATS Score** — How well the resume keywords align with the job description
  - **Skill Coverage** — Percentage of required skills matched
  - **Experience Relevance** — Relevance of prior roles to the position
  - **Education Match** — Educational qualifications vs. requirements
  - **Resume Quality** — Completeness, structure, and clarity
  - **Certification Bonus** — SkilledIn-issued or external certifications
  - **Verification Status** — SkilledIn Verified candidates receive a trust score boost
* **Ranked Candidate Leaderboard:** Applicants are displayed in a ranked order (1st → Nth) based on their composite AI score — the most qualified candidates always appear at the top.
* **Per-Candidate Detailed Report:** Click any applicant to view a comprehensive breakdown of their AI evaluation — individual parameter scores, resume strengths, identified gaps, and a final recruiter recommendation label (Strong Fit / Good Match / Moderate / Below Requirements).
* **Resume Preview & Download:** View and download each applicant's uploaded resume directly from the applicant panel without leaving the platform.
* **Verification Badge Visibility:** Applicants who hold the SkilledIn Verified badge are prominently flagged in the applicant list — giving recruiters immediate trust confidence.
* **One-Click Candidate Recruitment:** Recruiters can mark a candidate as "Recruited" directly from the applicant panel — triggering a status update visible to the candidate and logging the hire in the recruiter's activity history.
* **Search & Filter Applicants:** Filter the applicant pool by minimum ATS score, verification status, experience level, or skill keywords for quick targeted shortlisting.

---

### 🔍 Resume Search & Talent Sourcing

* **Smart Resume Database Search:** Recruiters can search the SkilledIn candidate database by skills, roles, experience level, location, or verification status — surfacing relevant candidates even before they apply to a specific job.
* **AI Candidate Scoring on Search Results:** Every candidate returned in a search is immediately scored by AI against the recruiter's current hiring context (active job requirements), giving instant relevance rankings even for passive candidates.
* **Candidate Profile Cards:** Each search result displays a summary candidate card with name, ATS score, key skills, verification status, and a quick-view resume preview.

---

### 🏢 Recruiter Profile & Company Management

* **Verified Recruiter Identity:** Recruiter accounts are tagged with "Verified Recruiter Account" status, building candidate trust when job postings are viewed.
* **Recruiter Details Dashboard:** Displays full recruiter profile — full name, company name, company role (HR Manager, Talent Acquisition Lead, etc.), email, phone, and Firebase UID.
* **Company Branding:** Company name and recruiter role are displayed prominently on the recruiter dashboard hero card and all job postings.
* **SkilledIn AI Recruiter Workspace Panel:** An AI sourcing status card confirms that the candidate match engine is active and sourcing is live against the `recruiters` Firestore collection.
* **Secure Account Management:** Recruiter accounts support full secure deletion — clearing Firestore profile, Firebase Auth credentials, company data, and all session records via a confirmation modal.

---

### 🎬 Animated Splash Screen

* **Branded App Introduction:** A richly animated brand splash screen introduces SkilledIn with a logo reveal animation, gradient tagline fade-in, and ambient glow pulse effects — creating an immediate premium first impression before routing to authentication.
* **Smart Route Detection:** After the splash animation completes, the app automatically detects whether a user session is active — routing returning users directly to their dashboard instead of the login screen.

---

### 👤 Job Seeker Profile Management

* **Comprehensive Profile Viewer:** Displays the full candidate profile — full name, email, phone, college/university, location, skills, bio, LinkedIn, GitHub, and portfolio link.
* **Verified Photo Display:** After completing the AI verification flow, the candidate's verified selfie photo is displayed on their profile card — replacing the default avatar with their authenticated identity photo.
* **Verification Status Integration:** The SkilledIn Verified badge is prominently rendered on the profile card with a shield icon and color-coded verified/unverified state.
* **Firestore Profile Sync:** Profile data is live-fetched from Firebase Firestore on load and always reflects the most up-to-date stored information.
* **Resume Preview Modal:** Uploaded resume documents can be previewed directly on the profile page in a full-screen modal with maximize support.
* **Image Document Preview:** All verification document images (ID, marksheet, degree) can be viewed in a full-screen preview modal with zoom-out support.
* **Quick Navigation to Verification:** A prominent CTA button on the profile page navigates users directly into the verification wizard to complete or review their verification status.

---

## 🛠️ Full Tech Stack & Technical Details

---

### ⚛️ Frontend Framework & Architecture

| Technology | Version | Purpose |
|---|---|---|
| **React** | v18.2.0 | Core component-based UI library |
| **JSX** | ES2022 | Declarative component templating |
| **Browser History API** | Native | Custom SPA routing via `pushState` / `replaceState` |
| **React Hooks** | Built-in | `useState`, `useEffect`, `useRef` for all state & effects |
| **Lucide React** | v0.344.0 | Consistent SVG icon library (50+ icons) |

> **No router library used.** The entire SPA navigation system is hand-crafted using the native Browser History API with hash-based routing — giving complete control over forward/back behavior, view transitions, and deep-linking.

---

### ⚡ Build Tooling & Performance Optimization

| Technology | Version | Purpose |
|---|---|---|
| **Vite** | v5.1.6 | Build tool — instant HMR, Rollup bundler |
| **@vitejs/plugin-react** | v4.2.1 | React fast-refresh + JSX transform |
| **Rollup Manual Chunks** | Built-in | Code-split into `vendor-react`, `vendor-firebase`, `vendor-misc` |
| **Vite Custom Middleware** | Built-in | Node.js RSS aggregator + AI proxy server |

The `vite.config.js` goes far beyond a standard config — it is a full Node.js server powering:
- A `/api/news` endpoint that fetches, filters, and deduplicates articles from 11 RSS feeds in real time.
- A `/api/nvidia/v1/` proxy that relays AI requests to NVIDIA's API, bypassing browser CORS restrictions in local development.
- Custom AI roadmap, interview, and course generation endpoints used server-side.

---

### ☁️ Backend, Database & Cloud Infrastructure

| Service | Version | Purpose |
|---|---|---|
| **Firebase Authentication** | v12.16.0 | Email/Password auth, session persistence, user management |
| **Firebase Cloud Firestore** | v12.16.0 | NoSQL database — `jobseekers`, `recruiters` collections |
| **Firebase Hosting** | Latest | Global CDN deployment with SSL & SPA rewrites |
| **Firebase Analytics** | v12.16.0 | Conditional usage analytics (browser-supported) |

**Firestore Collections Architecture:**
```
firestore/
├── jobseekers/{uid}         # Job seeker profiles, verification data, eval history
└── recruiters/{uid}         # Recruiter profiles, company info, job postings
```

---

### 🧠 Artificial Intelligence & Language Models

| Model | Provider | Used For |
|---|---|---|
| **deepseek-ai/deepseek-r1** | NVIDIA NIM | Resume evaluation, roadmaps, courses, chatbot |
| **deepseek-ai/deepseek-v4-pro** | NVIDIA NIM | Vision AI — photo, ID & document verification |
| **nvidia/llama-3.1-nemotron-70b-instruct** | NVIDIA NIM | Fallback LLM for all text generation tasks |
| **meta/llama-3.3-70b-instruct** | NVIDIA NIM | Chatbot secondary fallback model |

**Multi-Model Resilience Architecture:**
The AI service layer (`aiResumeService.js`) implements a nested retry loop across **2 AI models × 2 API endpoints** — automatically falling back through all 4 combinations before returning null. This guarantees near-100% AI availability even under rate limits, quota exhaustion, or endpoint failures.

```
Primary:    deepseek-r1 → /api/nvidia/ (proxy)
Fallback 1: deepseek-r1 → https://integrate.api.nvidia.com/ (direct)
Fallback 2: nemotron-70b → /api/nvidia/ (proxy)
Fallback 3: nemotron-70b → https://integrate.api.nvidia.com/ (direct)
```

---

### 📄 Document Processing Pipeline

| Technology | Version | Purpose |
|---|---|---|
| **PDF.js** | v3.11.174 (CDN) | Multi-page PDF text extraction |
| **Tesseract.js** | v7.0.0 | OCR text extraction from image resumes & ID documents |
| **Canvas API** | Native | Pixel-level skin tone & facial region analysis for photo verification |
| **FileReader API** | Native | DOCX and plain text resume reading |

**Resume Extraction Waterfall:**
```
PDF File     → PDF.js multi-page extraction → Binary stream fallback
Image File   → Tesseract.js OCR recognition
DOCX / Text  → FileReader plain text read
All formats  → Cleaned text → AI evaluation pipeline
```

---

### 📡 Data, APIs & Server Integrations

| Service | Version | Purpose |
|---|---|---|
| **rss-parser** | v3.13.0 | RSS feed parsing for 11 live news sources |
| **Express.js** | v5.2.1 | HTTP middleware framework inside Vite plugin server |
| **2Factor SMS API** | v1.0.6 | SMS OTP gateway for phone number verification |
| **NVIDIA NIM API** | REST | Primary AI inference endpoint |
| **Firebase REST** | v12 | Firestore document reads/writes |
| **Web Share API** | Native | Native share sheet for news articles |

---

### 💅 Styling, Animations & UI Design

| Element | Implementation |
|---|---|
| **CSS Framework** | None — 100% Vanilla CSS3 (`index.css`) |
| **Design Language** | Glassmorphism — `backdrop-filter: blur()` + transparency layers |
| **Ambient Background** | 3 animated gradient blobs (`blob-1`, `blob-2`, `blob-3`) with keyframe float animations |
| **Typography** | System-native font stack — no external font dependencies |
| **Layout System** | CSS Flexbox + CSS Grid — fully responsive |
| **Animations** | CSS `@keyframes` — entrance fades, pulse rings, floating blobs, loading spinners |
| **Custom Scrollbars** | Webkit scrollbar styling matching app's blue gradient palette |
| **Color Palette** | Deep navy (`#0F172A`), Royal blue (`#1E3A8A`, `#2563EB`), Soft white (`#F8FAFC`) |
| **Responsive Design** | `repeat(auto-fit, minmax())` grids + mobile flexbox stacking |

---

### 🛠️ Developer Tools & Version Control

| Tool | Purpose |
|---|---|
| **Git & GitHub** | Version control & source code hosting |
| **Firebase CLI** | Firestore rules, indexes, and Hosting deployment |
| **Node.js** | Runtime environment for Vite server & npm scripts |
| **npm** | Package management (`package.json`) |
| **Vite `.env.local`** | `import.meta.env` secure API key management |
| **ESLint v9** | Code quality with `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |

---

## 📁 Project Structure

```
SkilledIn/
│
├── src/
│   ├── App.jsx                       # Root — Firebase auth listener, role detection, SPA routing
│   ├── main.jsx                      # React DOM entry point
│   ├── firebase.js                   # Firebase app init, Auth & Firestore exports
│   │
│   ├── splash_screen.jsx             # Animated brand splash screen with logo reveal
│   ├── login_page.jsx                # Email/Password login with Remember Me & error handling
│   ├── signup_page.jsx               # Role-select registration (Job Seeker / Recruiter)
│   │
│   ├── jobseeker_main.jsx            # Job Seeker dashboard shell & navigation controller
│   ├── seeker_profile.jsx            # Candidate profile viewer with verification badge
│   ├── seeker_verification.jsx       # 3-Stage AI identity verification wizard
│   │
│   ├── recruiter_main.jsx            # Recruiter portal dashboard & talent sourcing hub
│   ├── recruiter_profile.jsx         # Recruiter profile viewer with company details
│   │
│   ├── ai_chatbot.jsx                # AI Career Advisor — multi-eval chatbot with history
│   ├── find_job.jsx                  # Smart job finder with AI job-match analysis engine
│   ├── know_value.jsx                # AI resume evaluator — ATS scoring & skill quiz
│   ├── interview_hack.jsx            # Interview prep — AI questions + mock interviewer bot
│   ├── job_preparation.jsx           # Career roadmap generator with phase unlock system
│   ├── learn_skill.jsx               # AI course generator with MCQ quiz & certification
│   ├── lets_discuss.jsx              # Threaded career community discussion forum
│   ├── breaking_news.jsx             # Live RSS tech & career news feed with filters
│   │
│   ├── api_news_controller.cjs       # Node.js RSS feed aggregator (11 feeds, dual filter)
│   ├── index.css                     # Global CSS — glassmorphism, animations, ambient blobs
│   │
│   ├── services/
│   │   ├── aiResumeService.js        # Core AI engine — DeepSeek/NVIDIA multi-model pipeline
│   │   ├── aiVerificationService.js  # AI Vision — photo, ID & marksheet verification
│   │   ├── emailService.js           # Email OTP generation & delivery
│   │   └── smsService.js             # SMS OTP delivery via 2Factor API
│   │
│   └── utils/
│       └── userCleanup.js            # Deleted user data purge utility
│
├── public/                           # Static assets (logo, images)
├── vite.config.js                    # Vite config + Node.js dev server (RSS + AI proxy)
├── firebase.json                     # Firebase Hosting config & SPA rewrite rules
├── firestore.rules                   # Firestore database security rules
├── .env.local                        # API keys (NOT committed to git)
├── package.json                      # Dependencies & npm scripts
└── index.html                        # Root HTML — PDF.js & Tesseract CDN scripts
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js **v18+**
- npm **v9+**
- A Firebase project (Auth + Firestore enabled)
- NVIDIA NIM API key ([Build NVIDIA](https://build.nvidia.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/sanchaymurugan22-prog/SkilledIn.git

# Enter project directory
cd SkilledIn

# Install all dependencies
npm install
```

### Environment Setup

Create `.env.local` in the project root:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# NVIDIA NIM API (DeepSeek R1 + DeepSeek Vision)
VITE_NVIDIA_API_KEY=your_nvidia_nim_api_key
```

### Development Server

```bash
npm run dev
# App runs at: http://localhost:5173
# AI Proxy at: http://localhost:5173/api/nvidia/v1/
# News API at: http://localhost:5173/api/news
```

### Production Build

```bash
npm run build
# Output in: /dist
```

### Deploy to Firebase Hosting

```bash
firebase deploy
# Deploys to: https://skilled-in.web.app
```

---

## 🌐 Live Demo

### 🔗 [https://skilled-in.web.app](https://skilled-in.web.app)

| Role | Test Credentials |
|---|---|
| Job Seeker | Register a new account with role "Job Seeker" |
| Recruiter | Register a new account with role "Recruiter" |

---

## 📜 License

This project is **proprietary** — all rights reserved by the author. Unauthorized copying, modification, distribution, or use of this software is strictly prohibited.

---

<div align="center">

**Built with ❤️ by Sanchay Murugan**

*SkilledIn — Where careers are built intelligently.*

</div>

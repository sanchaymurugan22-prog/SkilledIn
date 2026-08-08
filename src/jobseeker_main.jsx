import React, { useState } from 'react';
import SeekerProfile from './seeker_profile';
import SeekerVerification from './seeker_verification';
import LetsDiscuss from './lets_discuss';
import BreakingNews from './breaking_news';
import FindJob from './find_job';
import KnowValue from './know_value';
import JobPreparation from './job_preparation';
import InterviewHack from './interview_hack';
import LearnSkill from './learn_skill';
import AIChatbot from './ai_chatbot';
import { 
  LogOut, 
  Sparkles, 
  UploadCloud, 
  CheckCircle2, 
  Search, 
  TrendingUp, 
  Award, 
  User, 
  Phone, 
  Mail, 
  Building2, 
  Zap, 
  ShieldCheck, 
  ShieldAlert, 
  Star, 
  Target, 
  Briefcase, 
  Cpu, 
  Globe, 
  ArrowRight,
  MessageSquare,
  BarChart3,
  FileCheck,
  Menu,
  X,
  Info,
  DollarSign,
  FileText,
  BookOpen,
  Newspaper,
  Send,
  ThumbsUp,
  MessageCircle,
  Share2,
  Bookmark,
  Lock
} from 'lucide-react';

export default function JobseekerMain({ user, userProfile, onLogout, onReplaySplash }) {
  const [currentView, setCurrentView] = useState('main'); // 'main' | 'profile' | 'verification'
  const [activeEvalRecordForChat, setActiveEvalRecordForChat] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const userKey = user?.uid || user?.email || 'default';
  const [isVerified, setIsVerified] = useState(() => {
    if (userProfile?.isVerified) return true;
    const local = localStorage.getItem(`skilledin_verified_${userKey}`);
    return local === 'true';
  });
  const [verificationDetails, setVerificationDetails] = useState(() => {
    if (userProfile?.verificationDetails) return userProfile.verificationDetails;
    const local = localStorage.getItem(`skilledin_verification_details_${userKey}`);
    return local ? JSON.parse(local) : null;
  });
  const [failedLogos, setFailedLogos] = useState({});
  const username = userProfile?.fullName || user?.displayName || 'Job Seeker';

  // Interactive state for Let's Discuss
  const [discussions, setDiscussions] = useState([
    {
      id: 1,
      author: 'Alex Chen',
      role: 'Senior AI Engineer',
      avatarBg: '#2563EB',
      topic: 'Interview Prep',
      title: 'How to prepare for System Design & LLM Fine-Tuning interviews in 2026?',
      content: 'I have an upcoming technical round with an enterprise AI team. What are the key architectural topics recruiters assess during LLM system design evaluations?',
      likes: 24,
      replies: 8,
      timeAgo: '2 hours ago',
      isLiked: false
    },
    {
      id: 2,
      author: 'Priya Sharma',
      role: 'Full Stack Tech Lead',
      avatarBg: '#059669',
      topic: 'Resume Strategy',
      title: 'Optimizing ATS pass score to 95%+ using SkilledIn AI parser feedback',
      content: 'Just updated my project bullets with SkilledIn AI recommendations and received 4 direct recruiter interview requests! Highly recommend highlighting quantifiable metrics.',
      likes: 42,
      replies: 15,
      timeAgo: '5 hours ago',
      isLiked: true
    },
    {
      id: 3,
      author: 'Marcus Vance',
      role: 'Cloud Architecture Specialist',
      avatarBg: '#7C3AED',
      topic: 'Salary Insights',
      title: '2026 Global Remote Developer Salary & Compensation Benchmarks',
      content: 'Sharing data on expected compensation ranges for Senior Kubernetes & DevOps experts. What base salary ranges are candidates seeing in live enterprise offers?',
      likes: 56,
      replies: 19,
      timeAgo: '1 day ago',
      isLiked: false
    }
  ]);

  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostTopic, setNewPostTopic] = useState('Interview Prep');

  // Interactive state for News filter
  const [selectedNewsCategory, setSelectedNewsCategory] = useState('All');

  // News items data
  const newsItems = [
    {
      id: 1,
      category: 'AI Hiring Trends',
      tag: 'FEATURED',
      title: 'Enterprise Hiring Drive 2026: 340% Surge in Demand for Agentic AI Engineers',
      snippet: 'Major tech companies are prioritizing candidates with hands-on Large Language Model and autonomous agent experience, according to SkilledIn quarterly talent insights.',
      date: 'Aug 2, 2026',
      readTime: '4 min read',
      badgeColor: '#2563EB',
      image: '🤖'
    },
    {
      id: 2,
      category: 'Career Growth',
      tag: 'HOT TOPIC',
      title: 'How Semantic Resume Matching is Replacing Legacy Keyword ATS Scanners',
      snippet: 'Modern recruiters are bypassing rigid keyword filters in favor of DeepSeek vector embeddings, giving candidates with verified technical depth instant recruiter visibility.',
      date: 'Aug 1, 2026',
      readTime: '3 min read',
      badgeColor: '#059669',
      image: '📄'
    },
    {
      id: 3,
      category: 'Salary & Compensation',
      tag: 'NEW',
      title: '2026 Remote Work Salary Report: High-Demand Tech Skills Command 25% Premium',
      snippet: 'Data analytics, cybersecurity, and cloud backend engineering lead global compensation growth across North America, Europe, and Asia-Pacific tech hubs.',
      date: 'Jul 30, 2026',
      readTime: '5 min read',
      badgeColor: '#D97706',
      image: '📊'
    },
    {
      id: 4,
      category: 'AI Hiring Trends',
      tag: 'UPDATED',
      title: 'Top 10 Technical Skills Recruiter Algorithms Look For in Q3 2026',
      snippet: 'From Vector Databases (Milvus, Pinecone) to React 19 & Next.js App Router, see the full breakdown of top-ranked candidate credentials.',
      date: 'Jul 28, 2026',
      readTime: '6 min read',
      badgeColor: '#7C3AED',
      image: '🚀'
    }
  ];

  const handleAddDiscussion = (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: username,
      role: 'Job Seeker',
      avatarBg: '#2563EB',
      topic: newPostTopic,
      title: newPostTitle,
      content: newPostContent,
      likes: 1,
      replies: 0,
      timeAgo: 'Just now',
      isLiked: true
    };

    setDiscussions([newPost, ...discussions]);
    setNewPostTitle('');
    setNewPostContent('');
  };

  const handleToggleLike = (id) => {
    setDiscussions(discussions.map(item => {
      if (item.id === id) {
        return {
          ...item,
          likes: item.isLiked ? item.likes - 1 : item.likes + 1,
          isLiked: !item.isLiked
        };
      }
      return item;
    }));
  };

  // Page view routing
  if (currentView === 'profile') {
    return (
      <SeekerProfile
        user={user}
        userProfile={userProfile}
        isVerified={isVerified}
        verificationData={verificationDetails}
        onBack={() => setCurrentView('main')}
        onLogout={onLogout}
        onNavigateToVerification={() => setCurrentView('verification')}
      />
    );
  }
  if (currentView === 'verification') {
    return (
      <SeekerVerification
        user={user}
        userProfile={userProfile}
        onBack={() => setCurrentView('profile')}
        onLogout={onLogout}
        onCompleteVerification={(data) => {
          setIsVerified(true);
          if (data) setVerificationDetails(data);
          localStorage.setItem(`skilledin_verified_${userKey}`, 'true');
          setCurrentView('profile');
        }}
      />
    );
  }

  // RESTRICTED ACCESS SCREEN: If user is not verified and tries to access features in that dropdown column
  const restrictedFeatureViews = ['lets_discuss', 'breaking_news', 'find_job', 'know_value', 'job_preparation', 'interview_hack', 'learn_skill'];
  if (!isVerified && restrictedFeatureViews.includes(currentView)) {
    return (
      <div style={{ 
        width: '100%', 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        color: '#0F172A', 
        background: "linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 58, 138, 0.85)), url('/home_page.jpg') center/cover no-repeat fixed"
      }}>
        {/* 1. TOP PANEL: APP NAME, LOGO & TAGLINE */}
        <header style={{
          width: '100%',
          background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #1E40AF 100%)',
          color: '#FFFFFF',
          padding: '1.25rem 2rem',
          boxShadow: '0 8px 32px rgba(15, 23, 42, 0.4)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxSizing: 'border-box'
        }}>
          <div style={{ 
            maxWidth: '1360px', 
            margin: '0 auto', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img 
                src="/logo.jpeg" 
                alt="SkilledIn Logo" 
                style={{ width: '46px', height: '46px', borderRadius: '12px', objectFit: 'cover', border: '2px solid rgba(255, 255, 255, 0.25)' }}
                onError={(e) => { e.target.src = '/logo.png'; }}
              />
              <div>
                <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900', color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                  SkilledIn
                </h1>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#93C5FD', fontWeight: '500' }}>
                  AI-Powered Career & Talent Verification Platform
                </p>
              </div>
            </div>

            <button
              onClick={() => setCurrentView('main')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0.6rem 1.25rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                fontWeight: '700',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Back to Home
            </button>
          </div>
        </header>

        {/* 2. CENTER OF THE SCREEN: RED COLOUR BOX MESSAGE & DESCRIPTION */}
        <div style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2.5rem 1.5rem',
          boxSizing: 'border-box'
        }}>
          <div style={{
            maxWidth: '680px',
            width: '100%',
            background: 'linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%)',
            border: '2px solid #EF4444',
            borderRadius: '28px',
            padding: '2.75rem 2.25rem',
            textAlign: 'center',
            boxShadow: '0 25px 50px -12px rgba(239, 68, 68, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.25rem',
            boxSizing: 'border-box'
          }}>
            {/* Warning Icon */}
            <div style={{
              width: '68px',
              height: '68px',
              borderRadius: '50%',
              background: '#FCA5A5',
              border: '3px solid #DC2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(220, 38, 38, 0.25)'
            }}>
              <ShieldAlert size={36} style={{ color: '#991B1B' }} />
            </div>

            {/* Red Box Main Message */}
            <h2 style={{
              margin: 0,
              fontSize: '1.5rem',
              fontWeight: '900',
              color: '#991B1B',
              letterSpacing: '-0.01em',
              lineHeight: 1.35
            }}>
              verify yourself for accessing all the features of skilled in
            </h2>

            {/* Red Box Description */}
            <p style={{
              margin: 0,
              fontSize: '0.975rem',
              color: '#7F1D1D',
              lineHeight: 1.6,
              fontWeight: '500',
              maxWidth: '540px'
            }}>
              To access exclusive features in this dropdown menu (including <strong>Let's Discuss, Breaking News, Find Your Job, Know Your Value, Job Preparation, Interview Hacks, and Learn Your Skill</strong>), you must verify your identity & credentials and earn your green verified badge.
            </p>

            {/* Earn Badge Box */}
            <div style={{
              padding: '0.6rem 1.2rem',
              background: '#FFFFFF',
              borderRadius: '12px',
              border: '1px solid #FCA5A5',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span style={{ fontSize: '0.85rem', color: '#4B5563', fontWeight: '600' }}>Earn your badge:</span>
              <span style={{ background: '#DCFCE7', color: '#15803D', border: '1px solid #86EFAC', padding: '3px 10px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={14} style={{ color: '#16A34A' }} /> Verified Badge
              </span>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.75rem', width: '100%' }}>
              <button
                onClick={() => setCurrentView('verification')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '0.85rem 1.75rem',
                  borderRadius: '14px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
                  color: '#FFFFFF',
                  fontSize: '0.95rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(22, 163, 74, 0.35)',
                  transition: 'all 0.2s ease'
                }}
              >
                <ShieldCheck size={20} />
                <span>Verify Yourself Now</span>
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => setCurrentView('main')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '0.85rem 1.5rem',
                  borderRadius: '14px',
                  border: '1px solid #991B1B',
                  background: 'transparent',
                  color: '#991B1B',
                  fontSize: '0.95rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'lets_discuss') {
    return <LetsDiscuss user={user} userProfile={userProfile} onBack={() => setCurrentView('main')} onLogout={onLogout} />;
  }
  if (currentView === 'breaking_news') {
    return <BreakingNews user={user} userProfile={userProfile} onBack={() => setCurrentView('main')} onLogout={onLogout} />;
  }
  if (currentView === 'find_job') {
    return <FindJob user={user} userProfile={userProfile} onBack={() => setCurrentView('main')} onLogout={onLogout} />;
  }
  if (currentView === 'know_value') {
    return (
      <KnowValue
        user={user}
        userProfile={userProfile}
        onBack={() => setCurrentView('main')}
        onLogout={onLogout}
        onNavigateToChat={(record) => {
          setActiveEvalRecordForChat(record);
          setCurrentView('ai_chatbot');
        }}
      />
    );
  }
  if (currentView === 'ai_chatbot') {
    return (
      <AIChatbot
        user={user}
        userProfile={userProfile}
        evaluationRecord={activeEvalRecordForChat}
        onBack={() => setCurrentView('know_value')}
        onLogout={onLogout}
      />
    );
  }
  if (currentView === 'job_preparation') {
    return <JobPreparation user={user} userProfile={userProfile} onBack={() => setCurrentView('main')} onLogout={onLogout} />;
  }
  if (currentView === 'interview_hack') {
    return <InterviewHack user={user} userProfile={userProfile} onBack={() => setCurrentView('main')} onLogout={onLogout} />;
  }
  if (currentView === 'learn_skill') {
    return <LearnSkill user={user} userProfile={userProfile} onBack={() => setCurrentView('main')} onLogout={onLogout} />;
  }

  // Navigation Menu Options
  const menuItems = [
    { label: "Let's discuss", icon: <MessageSquare size={18} style={{ color: '#60A5FA' }} />, targetId: 'lets_discuss' },
    { label: 'Breaking news', icon: <Newspaper size={18} style={{ color: '#60A5FA' }} />, targetId: 'breaking_news' },
    { label: 'Find your job', icon: <Search size={18} style={{ color: '#60A5FA' }} />, targetId: 'find_job' },
    { label: 'Know your value', icon: <DollarSign size={18} style={{ color: '#60A5FA' }} />, targetId: 'know_value' },
    { label: 'Your job preparation', icon: <FileText size={18} style={{ color: '#60A5FA' }} />, targetId: 'job_preparation' },
    { label: 'Interview hack', icon: <Zap size={18} style={{ color: '#60A5FA' }} />, targetId: 'interview_hack' },
    { label: 'Learn your skill', icon: <BookOpen size={18} style={{ color: '#60A5FA' }} />, targetId: 'learn_skill' }
  ];

  // 30 Top Global & Indian Technology Companies with Original Logos
  const topCompanies = [
    { name: 'Google', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' },
    { name: 'Microsoft', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
    { name: 'Apple', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
    { name: 'Amazon', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Meta', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
    { name: 'NVIDIA', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg' },
    { name: 'Tesla', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png' },
    { name: 'Netflix', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
    { name: 'Adobe', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/adobe/adobe-original.svg' },
    { name: 'Salesforce', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg' },
    { name: 'IBM', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
    { name: 'Intel', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intel/intel-original.svg' },
    { name: 'Oracle', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg' },
    { name: 'Cisco', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg' },
    { name: 'Uber', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png' },
    { name: 'Spotify', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg' },
    { name: 'Airbnb', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg' },
    { name: 'Stripe', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg' },
    { name: 'OpenAI', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg' },
    { name: 'X / Twitter', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/57/X_logo_2023.svg' },

    // Top Indian Tech & Enterprise Giants
    { name: 'TCS', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg' },
    { name: 'Infosys', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg' },
    { name: 'Wipro', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg' },
    { name: 'HCLTech', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/07/HCLTech_Logo.svg' },
    { name: 'Tech Mahindra', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Tech_Mahindra_Logo.svg' },
    { name: 'Jio', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Reliance_Jio_Logo.svg' },
    { name: 'Zomato', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Zomato_Logo.svg' },
    { name: 'Swiggy', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.svg' },
    { name: 'Flipkart', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Flipkart_logo.svg' },
    { name: 'Paytm', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Paytm_Logo.svg' }
  ];

  // All App Services matching the dropdown features
  const appServices = [
    {
      icon: <MessageSquare size={24} style={{ color: '#2563EB' }} />,
      title: "Let's Discuss",
      description: "Interactive community and career Q&A hub for developers and job seekers to discuss tech topics, interview tips, and salary negotiation.",
      targetId: 'lets_discuss'
    },
    {
      icon: <Newspaper size={24} style={{ color: '#2563EB' }} />,
      title: "Breaking News",
      description: "Real-time tech industry news, AI breakthroughs, hiring trends, and market updates.",
      targetId: 'breaking_news'
    },
    {
      icon: <Search size={24} style={{ color: '#2563EB' }} />,
      title: "Find Your Job",
      description: "AI-powered job search engine matching candidate profiles directly with top verified hiring managers.",
      targetId: 'find_job'
    },
    {
      icon: <DollarSign size={24} style={{ color: '#2563EB' }} />,
      title: "Know Your Value",
      description: "Comprehensive salary benchmark calculator and compensation analysis for tech roles.",
      targetId: 'know_value'
    },
    {
      icon: <FileText size={24} style={{ color: '#2563EB' }} />,
      title: "Your Job Preparation",
      description: "Tailored interview prep guides, resume scoring, technical roadmaps, and practice questions.",
      targetId: 'job_preparation'
    },
    {
      icon: <Zap size={24} style={{ color: '#2563EB' }} />,
      title: "Interview Hack",
      description: "Cheat sheets, system design hacks, coding algorithms, and recruiter response strategies.",
      targetId: 'interview_hack'
    },
    {
      icon: <BookOpen size={24} style={{ color: '#2563EB' }} />,
      title: "Learn Your Skill",
      description: "Upskilling courses, skill gap analysis, and personalized learning path recommendations.",
      targetId: 'learn_skill'
    },
    {
      icon: <ShieldCheck size={24} style={{ color: '#2563EB' }} />,
      title: "Job Seeker Verification",
      description: "DeepSeek AI document, photo, education, and identity verification engine for verified candidate status.",
      targetId: 'verification'
    }
  ];

  // 20 Candidate Reviews
  const reviews = [
    { name: 'Sarah Jenkins', role: 'Senior React Developer', company: 'Placed at Google', comment: 'SkilledIn AI matched my resume to a senior frontend role in less than 24 hours. The match percentage was spot on!', stars: 5 },
    { name: 'Arjun Patel', role: 'Data Scientist', company: 'Placed at NVIDIA', comment: 'The AI skill extraction gave me insights on what skills to highlight. I got 3 interview requests in my first week.', stars: 5 },
    { name: 'Elena Rostova', role: 'DevOps Engineer', company: 'Placed at Microsoft', comment: 'No more black-hole job portals! Recruiters reached out directly after viewing my SkilledIn verified profile.', stars: 5 },
    { name: 'David Kim', role: 'Full Stack Developer', company: 'Placed at Meta', comment: 'The Job Preparation hacks and salary benchmarks gave me the confidence to negotiate a 35% higher offer!', stars: 5 },
    { name: 'Priya Nair', role: 'AI Research Scientist', company: 'Placed at OpenAI', comment: 'DeepSeek verification made my profile stand out immediately to top recruiters. Incredible platform!', stars: 5 },
    { name: 'Marcus Vance', role: 'Cloud Architect', company: 'Placed at Amazon', comment: 'Instant profile matching saved me weeks of manual applications. Landed my dream cloud architect role!', stars: 5 },
    { name: 'Jessica Taylor', role: 'UI/UX Designer', company: 'Placed at Apple', comment: 'The design and user experience of SkilledIn are unmatched. Found a great remote design role effortlessly.', stars: 5 },
    { name: 'Carlos Mendez', role: 'Backend Engineer', company: 'Placed at Stripe', comment: 'Direct recruiter messaging is a game changer. Applied with verified credentials and got an offer in 5 days.', stars: 5 },
    { name: 'Aisha Khan', role: 'Cybersecurity Analyst', company: 'Placed at Netflix', comment: 'Knowing my market value helped me secure a competitive salary. Highly recommend SkilledIn!', stars: 5 },
    { name: 'Liam O\'Connor', role: 'Mobile Developer (iOS)', company: 'Placed at Spotify', comment: 'The interview cheat sheets helped me ace 4 technical rounds effortlessly.', stars: 5 },
    { name: 'Ananya Sharma', role: 'ML Engineer', company: 'Placed at Tesla', comment: 'DeepSeek AI document verification gave recruiters 100% confidence in my credentials.', stars: 5 },
    { name: 'Kenji Sato', role: 'Systems Engineer', company: 'Placed at Oracle', comment: 'Top enterprise companies actively search candidates here. Got 2 direct interview invites!', stars: 5 },
    { name: 'Rachel Green', role: 'Product Manager', company: 'Placed at Salesforce', comment: 'Awesome skill gap insights that guided my preparation for product leadership rounds.', stars: 5 },
    { name: 'Vikram Reddy', role: 'Site Reliability Engineer', company: 'Placed at Uber', comment: 'Smooth verification process and instant recruiter connections!', stars: 5 },
    { name: 'Hannah Abbott', role: 'Frontend Engineer', company: 'Placed at Adobe', comment: 'Great platform! The resume score feedback directly improved my recruiter response rate.', stars: 5 },
    { name: 'Michael Chang', role: 'Data Engineer', company: 'Placed at Airbnb', comment: 'Landed a high-paying data role thanks to SkilledIn precision job matching!', stars: 5 },
    { name: 'Sophia Martinez', role: 'QA Automation Lead', company: 'Placed at Cisco', comment: 'The verified badge gave me high priority visibility with enterprise hiring managers.', stars: 5 },
    { name: 'Daniel Brooks', role: 'Security Architect', company: 'Placed at IBM', comment: 'Comprehensive, intuitive, and effective. The best career platform available today!', stars: 5 },
    { name: 'Fatima Al-Mansoor', role: 'Embedded Systems Dev', company: 'Placed at Intel', comment: 'Got direct interview calls without filling long application forms. Fantastic experience!', stars: 5 },
    { name: 'Oliver Wright', role: 'DevOps Lead', company: 'Placed at Twitter / X', comment: 'Super fast verification and instant interview scheduling with top tech companies.', stars: 5 }
  ];

  const filteredNews = selectedNewsCategory === 'All' 
    ? newsItems 
    : newsItems.filter(item => item.category === selectedNewsCategory);

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/home_page.jpg') center/cover no-repeat fixed"
    }}>
      
      {/* FULL HEIGHT MENU COLUMN DRAWER */}
      {isMenuOpen && (
        <>
          {/* Dark Blur Backdrop Overlay */}
          <div 
            onClick={() => setIsMenuOpen(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(4px)',
              zIndex: 999
            }}
          />

          {/* Full Height Column Drawer */}
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            bottom: 0,
            width: '290px',
            height: '100vh',
            background: 'linear-gradient(180deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
            borderRight: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '10px 0 35px rgba(0, 0, 0, 0.5)',
            padding: '1.5rem 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            zIndex: 1000,
            boxSizing: 'border-box'
          }}>
            {/* Top Section: Header & Navigation */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img 
                    src="/logo.jpeg" 
                    alt="SkilledIn" 
                    style={{ width: '36px', height: '36px', borderRadius: '10px', objectFit: 'cover' }}
                    onError={(e) => { e.target.src = '/logo.png'; }}
                  />
                  <span style={{ fontSize: '1.25rem', fontWeight: '900', color: '#FFFFFF', letterSpacing: '-0.02em' }}>SkilledIn</span>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                  style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#FFFFFF', borderRadius: '8px', padding: '6px', cursor: 'pointer', display: 'flex' }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Menu Navigation Links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {menuItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (item.targetId) {
                        setCurrentView(item.targetId);
                      }
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      border: 'none',
                      background: 'transparent',
                      color: '#E2E8F0',
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      textAlign: 'left',
                      cursor: 'pointer',
                      width: '100%',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(59, 130, 246, 0.25)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#E2E8F0';
                    }}
                  >
                    {item.icon}
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {!isVerified && (
                      <span style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#FCA5A5', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '2px 6px', borderRadius: '6px', fontSize: '0.7rem', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <Lock size={10} /> Locked
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom of Column: Profile Icon with Name of User & Logout Button */}
            <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.12)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setCurrentView('profile');
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0.85rem 1rem',
                  borderRadius: '16px',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.5) 0%, rgba(37, 99, 235, 0.3) 100%)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(30, 58, 138, 0.8) 0%, rgba(37, 99, 235, 0.5) 100%)';
                  e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(30, 58, 138, 0.5) 0%, rgba(37, 99, 235, 0.3) 100%)';
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                }}
              >
                {/* Profile Icon */}
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: '#2563EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <User size={20} style={{ color: '#FFFFFF' }} />
                </div>

                {/* User Name & Verification Status */}
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.925rem', fontWeight: '800', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>{username}</span>
                    {isVerified && (
                      <span style={{ background: '#DCFCE7', color: '#15803D', border: '1px solid #86EFAC', padding: '2px 6px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                        <CheckCircle2 size={10} style={{ color: '#16A34A' }} /> Verified
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '600', marginTop: '2px' }}>
                    {isVerified ? (
                      <span style={{ color: '#86EFAC', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle2 size={12} style={{ color: '#4ADE80' }} /> Verified Badge
                      </span>
                    ) : (
                      <span style={{ color: '#FCA5A5', fontWeight: '600' }}>
                        Not Verified
                      </span>
                    )}
                  </div>
                </div>
              </button>

              {/* Logout Button Below Profile */}
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  if (onLogout) onLogout();
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
                  color: '#FFFFFF',
                  fontWeight: '700',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)',
                  transition: 'all 0.2s ease'
                }}
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>

          </div>
        </>
      )}

      {/* 1. TOP FULL-WIDTH PANEL: LOGO, APP NAME & TAGLINE */}
      <header style={{
        width: '100%',
        background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #1E40AF 100%)',
        color: '#FFFFFF',
        padding: '1.25rem 2rem',
        boxShadow: '0 8px 32px rgba(15, 23, 42, 0.3)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ 
          maxWidth: '1360px', 
          margin: '0 auto', 
          display: 'grid', 
          gridTemplateColumns: 'auto 1fr auto', 
          alignItems: 'center', 
          gap: '1.5rem',
          position: 'relative'
        }}>
          
          {/* Left Corner: Menu Button */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Navigation Menu"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0.6rem 1.1rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                background: isMenuOpen ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                fontWeight: '700',
                fontSize: '0.9rem',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                transition: 'all 0.2s ease'
              }}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              <span>Menu</span>
            </button>
          </div>

          {/* Center: App Logo, App Name, and Tagline (Centered) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img 
                src="/logo.jpeg" 
                alt="SkilledIn Logo" 
                style={{ 
                  width: '46px', 
                  height: '46px', 
                  borderRadius: '14px', 
                  objectFit: 'cover',
                  border: '2px solid rgba(255, 255, 255, 0.25)',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.25)' 
                }}
                onError={(e) => { e.target.src = '/logo.png'; }}
              />
              <h1 style={{ fontSize: '1.75rem', fontWeight: '900', margin: 0, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
                SkilledIn
              </h1>
            </div>
            <p style={{ fontSize: '0.825rem', color: '#93C5FD', margin: 0, fontWeight: '500' }}>
              Where AI Meets Talent • Smart Career & Job Matching Platform
            </p>
          </div>

          {/* Right Corner: Medium Profile Icon & Logout Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1rem' }}>
            {/* Medium Profile Icon (Clicking opens seeker_profile page) */}
            <div 
              title="View Job Seeker Details"
              onClick={() => setCurrentView('profile')}
              style={{ 
                width: '42px', 
                height: '42px', 
                borderRadius: '50%', 
                background: isVerified ? 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)' : 'linear-gradient(135deg, rgba(59, 130, 246, 0.35) 0%, rgba(37, 99, 235, 0.6) 100%)', 
                border: `2px solid ${isVerified ? '#86EFAC' : 'rgba(255, 255, 255, 0.3)'}`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: isVerified ? '0 4px 14px rgba(22, 163, 74, 0.4)' : '0 4px 14px rgba(0, 0, 0, 0.25)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                position: 'relative'
              }}
            >
              <User size={22} style={{ color: '#FFFFFF' }} />
              {isVerified && (
                <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', background: '#16A34A', borderRadius: '50%', border: '2px solid #0F172A', display: 'flex', padding: '1px' }}>
                  <CheckCircle2 size={12} style={{ color: '#FFFFFF' }} />
                </div>
              )}
            </div>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0.55rem 1.1rem',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
                color: '#FFFFFF',
                fontWeight: '600',
                fontSize: '0.875rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)',
                transition: 'all 0.2s ease'
              }}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

        </div>
      </header>

      {/* MAIN CONTAINER - FULL WINDOW FIT */}
      <main style={{ flex: 1, width: '100%', maxWidth: '1360px', margin: '0 auto', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem', boxSizing: 'border-box' }}>
        
        {/* 2. WELCOME MESSAGE SECTION */}
        <section style={{
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(12px)',
          borderRadius: '24px',
          padding: '2.5rem 2rem',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '220px', height: '220px', background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%' }}></div>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: '#EFF6FF', borderRadius: '20px', color: '#2563EB', fontWeight: '700', fontSize: '0.85rem', marginBottom: '1rem' }}>
            <Sparkles size={16} /> Welcome to your Job Seeker Portal
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
            Welcome, <span style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{username}</span>! 👋
          </h2>

          <p style={{ fontSize: '1.15rem', color: '#334155', margin: 0, maxWidth: '900px', lineHeight: '1.6', fontWeight: '500' }}>
            We're thrilled to have you here. Your personalized AI assistant is ready to help you analyze your resume, discover matching job opportunities from leading tech companies, and accelerate your career trajectory.
          </p>

          {/* Quick Profile Summary Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginTop: '1.75rem', paddingTop: '1.5rem', borderTop: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B', background: '#F1F5F9', padding: '8px 14px', borderRadius: '10px', border: '1px solid #CBD5E1', fontWeight: '600' }}>
              <Mail size={16} style={{ color: '#2563EB' }} />
              <strong>Email:</strong> {userProfile?.email || user?.email}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B', background: '#F1F5F9', padding: '8px 14px', borderRadius: '10px', border: '1px solid #CBD5E1', fontWeight: '600' }}>
              <Phone size={16} style={{ color: '#2563EB' }} />
              <strong>Phone:</strong> {userProfile?.phoneNumber || 'Not provided'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: isVerified ? '#15803D' : '#DC2626', background: isVerified ? '#DCFCE7' : '#FEF2F2', padding: '8px 14px', borderRadius: '10px', border: `1px solid ${isVerified ? '#86EFAC' : '#FCA5A5'}`, fontWeight: '600' }}>
              {isVerified ? <CheckCircle2 size={16} style={{ color: '#16A34A' }} /> : <ShieldAlert size={16} style={{ color: '#DC2626' }} />}
              <strong>Status:</strong> {isVerified ? '✓ Verified Job Seeker' : 'Unverified Job Seeker'}
            </div>
          </div>
        </section>

        {/* 1. WHAT SKILLEDIN DOES BOX - ALL APP SERVICES */}
        <section id="what-skilledin-does-section" style={{
          background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #3B82F6 100%)',
          borderRadius: '28px',
          padding: '3rem 2.5rem',
          color: '#FFFFFF',
          boxShadow: '0 20px 45px rgba(37, 99, 235, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}>
          <div>
            <span style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '6px', 
              background: 'rgba(255, 255, 255, 0.2)', 
              backdropFilter: 'blur(10px)',
              padding: '6px 14px', 
              borderRadius: '20px', 
              fontSize: '0.85rem', 
              fontWeight: '700', 
              marginBottom: '1rem',
              color: '#FFFFFF'
            }}>
              <Zap size={16} /> All Platform Features & Services
            </span>
            <h3 style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0 0 0.75rem 0', lineHeight: '1.2' }}>
              What SkilledIn Does For Your Career
            </h3>
            <p style={{ fontSize: '1.05rem', color: '#E0F2FE', margin: 0, maxWidth: '950px', lineHeight: '1.6' }}>
              SkilledIn is a comprehensive AI talent ecosystem equipped with 8 powerful services designed to accelerate your job search, verify your credentials, and connect you directly with top recruiters.
            </p>
          </div>

          {/* ALL 8 APP SERVICES GRID */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '0.5rem' }}>
            {appServices.map((service, idx) => (
              <div 
                key={idx} 
                onClick={() => {
                  if (service.targetId === 'lets_discuss') setCurrentView('lets_discuss');
                  else if (service.targetId === 'breaking_news') setCurrentView('breaking_news');
                  else if (service.targetId === 'verification') setCurrentView('verification');
                  else alert(`Navigating to service: ${service.title}`);
                }}
                style={{ 
                  background: 'rgba(255, 255, 255, 0.1)', 
                  backdropFilter: 'blur(12px)', 
                  borderRadius: '20px', 
                  padding: '1.5rem', 
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, background 0.2s ease'
                }}
              >
                <div style={{ background: '#FFFFFF', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                  {service.icon}
                </div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '800', margin: '0 0 0.5rem 0', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>{service.title}</span>
                  <ArrowRight size={16} style={{ color: '#93C5FD' }} />
                </h4>
                <p style={{ fontSize: '0.9rem', color: '#DBEAFE', margin: 0, lineHeight: '1.5' }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. TOP COMPANIES BOX - 20 COMPANIES HORIZONTAL SLIDE VIEW */}
        <section id="top-companies-section" style={{
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(12px)',
          borderRadius: '28px',
          padding: '2.5rem 2rem',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: '#EFF6FF', borderRadius: '20px', color: '#2563EB', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <Building2 size={16} /> Global Enterprise Employers
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.25rem 0' }}>
              Top Companies Hiring on SkilledIn
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', margin: 0 }}>
              Swipe horizontally to explore top global technology companies recruiting verified talent.
            </p>
          </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        .no-scrollbar {
          -ms-overflow-style: none !important;
          scrollbar-width: none !important;
        }
      `}</style>

          {/* HORIZONTAL SLIDING VIEW FOR TOP 20 COMPANIES - HIDDEN SCROLLBAR & LARGER CARDS */}
          <div 
            className="no-scrollbar"
            style={{ 
              display: 'flex', 
              overflowX: 'auto', 
              gap: '1.5rem', 
              padding: '0.75rem 0.25rem 1rem 0.25rem',
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch'
            }}>
            {topCompanies.filter(comp => !failedLogos[comp.name]).map((comp, idx) => (
              <div 
                key={idx} 
                style={{ 
                  flex: '0 0 auto', 
                  width: '185px', 
                  height: '145px',
                  background: '#FFFFFF', 
                  borderRadius: '24px', 
                  padding: '1.5rem 1.25rem', 
                  border: '1px solid #E2E8F0', 
                  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  gap: '12px'
                }}
              >
                <img 
                  src={comp.logoUrl} 
                  alt={comp.name} 
                  style={{ width: '56px', height: '56px', objectFit: 'contain' }}
                  onError={() => {
                    setFailedLogos(prev => ({ ...prev, [comp.name]: true }));
                  }}
                />
                <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0F172A', whiteSpace: 'nowrap' }}>{comp.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. WHAT CANDIDATES SAY BOX - 20 REVIEWS HORIZONTAL SLIDE VIEW */}
        <section id="what-candidates-say-section" style={{
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(12px)',
          borderRadius: '28px',
          padding: '2.5rem 2rem',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: '#FEF3C7', borderRadius: '20px', color: '#D97706', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <Star size={16} fill="#D97706" /> Candidate Testimonials
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.25rem 0' }}>
              What Candidates Say About SkilledIn
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748B', margin: 0 }}>
              Swipe horizontally to view verified candidate reviews from software engineers and developers worldwide.
            </p>
          </div>

          {/* HORIZONTAL SLIDING VIEW FOR 20 REVIEWS - HIDDEN SCROLLBAR */}
          <div 
            className="no-scrollbar"
            style={{ 
              display: 'flex', 
              overflowX: 'auto', 
              gap: '1.5rem', 
              padding: '0.75rem 0.25rem 1rem 0.25rem',
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch'
            }}>
            {reviews.map((rev, idx) => (
              <div 
                key={idx} 
                style={{ 
                  flex: '0 0 auto', 
                  width: '320px', 
                  background: '#FFFFFF', 
                  borderRadius: '20px', 
                  padding: '1.75rem', 
                  border: '1px solid #E2E8F0', 
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between',
                  gap: '1rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '0.75rem', color: '#F59E0B' }}>
                    {[...Array(rev.stars)].map((_, i) => (
                      <Star key={i} size={16} fill="#F59E0B" />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.925rem', color: '#334155', fontStyle: 'italic', margin: 0, lineHeight: '1.5' }}>
                    "{rev.comment}"
                  </p>
                </div>
                <div style={{ paddingTop: '0.75rem', borderTop: '1px solid #F1F5F9' }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A' }}>{rev.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600' }}>{rev.role}</div>
                  <div style={{ fontSize: '0.75rem', color: '#2563EB', fontWeight: '700', marginTop: '2px' }}>{rev.company}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer style={{ width: '100%', background: '#0F172A', color: '#64748B', padding: '1.5rem 2rem', textAlign: 'center', borderTop: '1px solid #1E293B', fontSize: '0.875rem' }}>
        <p style={{ margin: 0 }}>
          © 2026 SkilledIn Platform. All rights reserved. • Powered by AI Resume Intelligence.
        </p>
      </footer>

    </div>
  );
}

import React, { useState } from 'react';
import SeekerProfile from './seeker_profile';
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
  BookOpen
} from 'lucide-react';

export default function JobseekerMain({ user, userProfile, onLogout, onReplaySplash }) {
  const [currentView, setCurrentView] = useState('main'); // 'main' | 'profile'
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const username = userProfile?.fullName || user?.displayName || 'Job Seeker';

  // If user navigated to profile view, render SeekerProfile page
  if (currentView === 'profile') {
    return (
      <SeekerProfile
        user={user}
        userProfile={userProfile}
        onBack={() => setCurrentView('main')}
        onLogout={onLogout}
      />
    );
  }

  // Navigation Menu Options
  const menuItems = [
    { label: 'About', icon: <Info size={18} style={{ color: '#60A5FA' }} />, targetId: 'about-section' },
    { label: 'Find your job', icon: <Search size={18} style={{ color: '#60A5FA' }} />, targetId: 'top-companies-section' },
    { label: 'Know your value', icon: <DollarSign size={18} style={{ color: '#60A5FA' }} />, targetId: 'impact-stats-section' },
    { label: 'Your job preparation', icon: <FileText size={18} style={{ color: '#60A5FA' }} />, targetId: 'key-features-section' },
    { label: 'Interview hack', icon: <Zap size={18} style={{ color: '#60A5FA' }} />, targetId: 'ai-tech-section' },
    { label: 'Learn your skill', icon: <BookOpen size={18} style={{ color: '#60A5FA' }} />, targetId: 'key-features-section' }
  ];

  // Sample data for Top Companies
  const topCompanies = [
    { name: 'TechCorp Solutions', logo: '🏢', roles: '42 Openings', rating: '4.9 ★', category: 'Software & AI' },
    { name: 'Innovate AI Labs', logo: '🤖', roles: '28 Openings', rating: '4.8 ★', category: 'Machine Learning' },
    { name: 'Global Nexus', logo: '🌐', roles: '65 Openings', rating: '4.9 ★', category: 'Enterprise Tech' },
    { name: 'DataPulse Cloud', logo: '☁️', roles: '34 Openings', rating: '4.7 ★', category: 'Data & Analytics' },
    { name: 'NextGen Mobility', logo: '🚀', roles: '19 Openings', rating: '5.0 ★', category: 'Automotive & IoT' },
    { name: 'CyberShield Systems', logo: '🛡️', roles: '23 Openings', rating: '4.9 ★', category: 'Cybersecurity' },
  ];

  // Sample data for Platform Features
  const features = [
    {
      icon: <Cpu size={24} style={{ color: '#2563EB' }} />,
      title: 'DeepSeek AI Resume Intelligence',
      description: 'Instant parsing of your resume to highlight key technical skills, experience level, and ATS compatibility index.'
    },
    {
      icon: <Target size={24} style={{ color: '#2563EB' }} />,
      title: 'Precision Job Match Engine',
      description: 'Algorithmic matching between your profile vectors and live recruiter job descriptions with % match scores.'
    },
    {
      icon: <MessageSquare size={24} style={{ color: '#2563EB' }} />,
      title: 'Direct Recruiter Connections',
      description: 'Skip standard application black holes and get noticed directly by verified talent acquisition managers.'
    },
    {
      icon: <BarChart3 size={24} style={{ color: '#2563EB' }} />,
      title: 'Skill Gap & Career Analytics',
      description: 'Personalized recommendations on in-demand skills to learn next for higher salary offers.'
    },
    {
      icon: <FileCheck size={24} style={{ color: '#2563EB' }} />,
      title: 'Automated ATS Optimization',
      description: 'Tailor your resume for specific job postings to achieve 90%+ recruiter ATS pass rates.'
    },
    {
      icon: <Zap size={24} style={{ color: '#2563EB' }} />,
      title: 'One-Click Smart Application',
      description: 'Apply instantly to top verified job openings with pre-filled AI verified credentials.'
    }
  ];

  // Sample User Reviews
  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'Senior React Developer',
      company: 'Placed at TechCorp',
      comment: 'SkilledIn AI matched my resume to a senior frontend role in less than 24 hours. The match percentage was spot on!',
      stars: 5
    },
    {
      name: 'Arjun Patel',
      role: 'Data Scientist',
      company: 'Placed at DataPulse',
      comment: 'The AI skill extraction gave me insights on what skills to highlight. I got 3 interview requests in my first week.',
      stars: 5
    },
    {
      name: 'Elena Rostova',
      role: 'DevOps Engineer',
      company: 'Placed at Global Nexus',
      comment: 'No more black-hole job portals! Recruiters reached out directly after viewing my SkilledIn match score.',
      stars: 5
    }
  ];

  return (
    <div style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', color: '#0F172A', backgroundColor: '#F8FAFC' }}>
      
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
                        const el = document.getElementById(item.targetId);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
                    <span>{item.label}</span>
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

                {/* User Name & Click Subtext */}
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.925rem', fontWeight: '800', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {username}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#93C5FD', fontWeight: '600' }}>
                    View Profile details →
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
        boxShadow: '0 8px 32px rgba(15, 23, 42, 0.15)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ 
          maxWidth: '1280px', 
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
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.35) 0%, rgba(37, 99, 235, 0.6) 100%)', 
                border: '2px solid rgba(255, 255, 255, 0.3)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease'
              }}
            >
              <User size={22} style={{ color: '#FFFFFF' }} />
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

      {/* MAIN CONTAINER */}
      <main style={{ flex: 1, width: '100%', maxWidth: '1280px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        {/* 2. WELCOME MESSAGE SECTION */}
        <section style={{
          background: '#FFFFFF',
          borderRadius: '24px',
          padding: '2.5rem 2rem',
          border: '1px solid #E2E8F0',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '220px', height: '220px', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%' }}></div>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: '#EFF6FF', borderRadius: '20px', color: '#2563EB', fontWeight: '700', fontSize: '0.85rem', marginBottom: '1rem' }}>
            <Sparkles size={16} /> Welcome to your Job Seeker Portal
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
            Welcome, <span style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{username}</span>! 👋
          </h2>

          <p style={{ fontSize: '1.15rem', color: '#475569', margin: 0, maxWidth: '850px', lineHeight: '1.6', fontWeight: '400' }}>
            We're thrilled to have you here. Your personalized AI assistant is ready to help you analyze your resume, discover matching job opportunities from leading tech companies, and accelerate your career trajectory.
          </p>

          {/* Quick Profile Summary Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginTop: '1.75rem', paddingTop: '1.5rem', borderTop: '1px solid #F1F5F9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#334155', background: '#F8FAFC', padding: '8px 14px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
              <Mail size={16} style={{ color: '#2563EB' }} />
              <strong>Email:</strong> {userProfile?.email || user?.email}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#334155', background: '#F8FAFC', padding: '8px 14px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
              <Phone size={16} style={{ color: '#2563EB' }} />
              <strong>Phone:</strong> {userProfile?.phoneNumber || 'Not provided'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#334155', background: '#F8FAFC', padding: '8px 14px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
              <ShieldCheck size={16} style={{ color: '#16A34A' }} />
              <strong>Status:</strong> Verified Job Seeker
            </div>
          </div>
        </section>

        {/* 3. BIG DESCRIPTION OF WHAT OUR APP WILL DO */}
        <section style={{
          background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #3B82F6 100%)',
          borderRadius: '28px',
          padding: '3rem 2.5rem',
          color: '#FFFFFF',
          boxShadow: '0 20px 45px rgba(37, 99, 235, 0.25)',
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
              <Zap size={16} /> Intelligent Career Engine
            </span>
            <h3 style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0 0 1rem 0', lineHeight: '1.2' }}>
              What SkilledIn Does For Your Career
            </h3>
            <p style={{ fontSize: '1.1rem', color: '#E0F2FE', margin: 0, maxWidth: '950px', lineHeight: '1.7' }}>
              SkilledIn is an AI-first talent ecosystem designed to replace legacy, inefficient job search processes. Using state-of-the-art Large Language Models and semantic matching algorithms, SkilledIn parses your resume, measures your technical depth across 500+ skills, and directly connects you with active enterprise recruiters. No candidate black holes, no spam applications—just direct, high-intent career matches tailored to your exact profile.
            </p>
          </div>

          {/* 3 Core Highlight Pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '0.5rem' }}>
            
            <div style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(12px)', borderRadius: '20px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
              <div style={{ background: '#FFFFFF', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <Cpu size={22} style={{ color: '#2563EB' }} />
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: '800', margin: '0 0 0.5rem 0', color: '#FFFFFF' }}>
                1. AI Resume Scoring & Parsing
              </h4>
              <p style={{ fontSize: '0.95rem', color: '#DBEAFE', margin: 0, lineHeight: '1.5' }}>
                Instantly extract hard skills, project accomplishments, and education with high-precision DeepSeek AI parsers.
              </p>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(12px)', borderRadius: '20px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
              <div style={{ background: '#FFFFFF', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <Target size={22} style={{ color: '#2563EB' }} />
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: '800', margin: '0 0 0.5rem 0', color: '#FFFFFF' }}>
                2. Real-Time Recruiter Matching
              </h4>
              <p style={{ fontSize: '0.95rem', color: '#DBEAFE', margin: 0, lineHeight: '1.5' }}>
                Get discovered by recruiters looking for candidates with your exact technical match score and experience.
              </p>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(12px)', borderRadius: '20px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
              <div style={{ background: '#FFFFFF', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <TrendingUp size={22} style={{ color: '#2563EB' }} />
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: '800', margin: '0 0 0.5rem 0', color: '#FFFFFF' }}>
                3. Career Growth Trajectory
              </h4>
              <p style={{ fontSize: '0.95rem', color: '#DBEAFE', margin: 0, lineHeight: '1.5' }}>
                Receive data-backed recommendations on high-value skills to boost your market salary and job eligibility.
              </p>
            </div>

          </div>
        </section>

        {/* 4. DOWN A BIG HEADING LIKE "MORE ABOUT SKILLEDIN" & MANY CONTENTS */}
        <section id="about-section" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          {/* BIG SECTION HEADER */}
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: '#DBEAFE', borderRadius: '30px', color: '#1E3A8A', fontWeight: '800', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
              <Globe size={16} style={{ color: '#2563EB' }} /> Discover Platform Depth
            </div>
            <h2 style={{ fontSize: '2.6rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.75rem 0', letterSpacing: '-0.03em' }}>
              More About SkilledIn
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#64748B', margin: 0, lineHeight: '1.6' }}>
              Explore how SkilledIn empowers job seekers with top company partnerships, AI technology integrations, candidate reviews, and real-time career tools.
            </p>
          </div>

          {/* CONTENT SUB-SECTION 1: TOP COMPANIES HIRING */}
          <div id="top-companies-section" style={{ background: '#FFFFFF', borderRadius: '24px', padding: '2.25rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Building2 size={24} style={{ color: '#2563EB' }} /> Top Companies Hiring on SkilledIn
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#64748B', margin: '4px 0 0 0' }}>
                  Verified recruiters from top tech enterprises are actively searching for talent right now.
                </p>
              </div>
              <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '6px 14px', borderRadius: '20px' }}>
                1,200+ Partnered Companies
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {topCompanies.map((comp, idx) => (
                <div key={idx} style={{ background: '#F8FAFC', borderRadius: '16px', padding: '1.25rem', border: '1px solid #E2E8F0', transition: 'transform 0.2s ease, boxShadow 0.2s ease', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '2rem' }}>{comp.logo}</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#16A34A', background: '#DCFCE7', padding: '3px 8px', borderRadius: '6px' }}>
                      {comp.roles}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0F172A', margin: '0 0 4px 0' }}>{comp.name}</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: '#64748B' }}>
                    <span>{comp.category}</span>
                    <span style={{ fontWeight: '700', color: '#D97706' }}>{comp.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CONTENT SUB-SECTION 2: CORE PLATFORM FEATURES */}
          <div id="key-features-section" style={{ background: '#FFFFFF', borderRadius: '24px', padding: '2.25rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Sparkles size={24} style={{ color: '#2563EB' }} /> Key Features Designed For Job Seekers
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#64748B', margin: '4px 0 0 0' }}>
                Everything you need to showcase your talent, optimize your applications, and land your ideal role.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {features.map((feat, idx) => (
                <div key={idx} style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    {feat.icon}
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0F172A', margin: '0 0 0.5rem 0' }}>{feat.title}</h4>
                  <p style={{ fontSize: '0.925rem', color: '#475569', margin: 0, lineHeight: '1.5' }}>{feat.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CONTENT SUB-SECTION 3: AI INTEGRATION DEEP DIVE & STATS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
            
            {/* AI Integration Deep Dive */}
            <div id="ai-tech-section" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', color: '#FFFFFF', borderRadius: '24px', padding: '2.25rem', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.15)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(37,99,235,0.25)', borderRadius: '20px', color: '#60A5FA', fontWeight: '700', fontSize: '0.8rem', marginBottom: '1rem' }}>
                <Cpu size={14} /> AI Technology Architecture
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', margin: '0 0 1rem 0' }}>
                Powered by Advanced DeepSeek AI
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#94A3B8', lineHeight: '1.6', margin: '0 0 1.5rem 0' }}>
                SkilledIn leverages advanced DeepSeek AI models to analyze unstructured resume documents (PDF, DOCX) into semantic skill vectors. This enables context-aware matching that goes beyond simple keyword searching.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#E2E8F0' }}>
                  <CheckCircle2 size={18} style={{ color: '#38BDF8' }} />
                  <span>Semantic Skill Embeddings & Clustering</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#E2E8F0' }}>
                  <CheckCircle2 size={18} style={{ color: '#38BDF8' }} />
                  <span>Real-time ATS Compatibility Scoring</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#E2E8F0' }}>
                  <CheckCircle2 size={18} style={{ color: '#38BDF8' }} />
                  <span>Automated Career Roadmap & Skill Gap Alerts</span>
                </div>
              </div>
            </div>

            {/* Impact Metrics & Stats */}
            <div id="impact-stats-section" style={{ background: '#FFFFFF', borderRadius: '24px', padding: '2.25rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0F172A', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Award size={24} style={{ color: '#2563EB' }} /> SkilledIn Impact Statistics
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#64748B', margin: '0 0 1.5rem 0' }}>
                  Empowering thousands of job seekers globally with proven outcomes.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: '900', color: '#2563EB' }}>98.4%</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600', marginTop: '2px' }}>Skill Match Accuracy</div>
                </div>
                <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: '900', color: '#2563EB' }}>50,000+</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600', marginTop: '2px' }}>Successful Placements</div>
                </div>
                <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: '900', color: '#2563EB' }}>3.2x</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600', marginTop: '2px' }}>Faster Recruiter Responses</div>
                </div>
                <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: '900', color: '#2563EB' }}>4.9/5</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600', marginTop: '2px' }}>Candidate Satisfaction</div>
                </div>
              </div>
            </div>

          </div>

          {/* CONTENT SUB-SECTION 4: REVIEWS ABOUT OUR APP */}
          <div style={{ background: '#FFFFFF', borderRadius: '24px', padding: '2.25rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
            <div style={{ marginBottom: '1.75rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0F172A', margin: '0 0 0.5rem 0' }}>
                What Candidates Say About SkilledIn
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#64748B', margin: 0 }}>
                Real feedback from developers, designers, and engineers who found their ideal job using SkilledIn.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {reviews.map((rev, idx) => (
                <div key={idx} style={{ background: '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '0.75rem', color: '#F59E0B' }}>
                      {[...Array(rev.stars)].map((_, i) => (
                        <Star key={i} size={16} fill="#F59E0B" />
                      ))}
                    </div>
                    <p style={{ fontSize: '0.95rem', color: '#334155', fontStyle: 'italic', margin: '0 0 1.25rem 0', lineHeight: '1.5' }}>
                      "{rev.comment}"
                    </p>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A' }}>{rev.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600' }}>{rev.role}</div>
                    <div style={{ fontSize: '0.75rem', color: '#2563EB', fontWeight: '700', marginTop: '2px' }}>{rev.company}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FINAL CALL-TO-ACTION BANNER */}
          <div style={{ 
            background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)', 
            borderRadius: '24px', 
            padding: '2.5rem 2rem', 
            color: '#FFFFFF', 
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.25rem',
            boxShadow: '0 12px 32px rgba(15, 23, 42, 0.2)'
          }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '900', margin: 0 }}>
              Ready to Accelerate Your Career with SkilledIn?
            </h3>
            <p style={{ fontSize: '1rem', color: '#93C5FD', margin: 0, maxWidth: '600px' }}>
              Upload your resume now to instantly analyze your skills, increase visibility with recruiters, and land top job offers.
            </p>
            <button style={{
              background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
              color: '#FFFFFF',
              fontWeight: '800',
              padding: '0.9rem 2rem',
              borderRadius: '14px',
              border: 'none',
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 8px 24px rgba(37, 99, 235, 0.4)',
              transition: 'transform 0.2s ease'
            }}>
              <UploadCloud size={20} /> Upload Resume & Start Matching
            </button>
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

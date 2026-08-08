import React, { useState } from 'react';
import { 
  ArrowLeft, 
  BookOpen, 
  Award, 
  GraduationCap, 
  PlayCircle, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  LogOut 
} from 'lucide-react';

export default function LearnSkill({ user, userProfile, onBack, onLogout }) {
  const [selectedCourseCategory, setSelectedCourseCategory] = useState('All');
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  const coursesList = [
    {
      id: 1,
      title: 'Mastering LLM Agents & Vector Databases in Python',
      provider: 'SkilledIn AI Academy',
      level: 'Advanced',
      category: 'AI & Machine Learning',
      duration: '6 Modules • 12 Hours',
      rating: '4.9 ★ (1,420 students)',
      image: '🧠'
    },
    {
      id: 2,
      title: 'Next.js 15 & React 19 Full-Stack Masterclass',
      provider: 'Frontend Engineers Guild',
      level: 'Intermediate',
      category: 'Web Development',
      duration: '8 Modules • 16 Hours',
      rating: '4.8 ★ (2,100 students)',
      image: '⚛️'
    },
    {
      id: 3,
      title: 'Kubernetes & Cloud Infrastructure for Enterprise DevOps',
      provider: 'Cloud Native Alliance',
      level: 'Intermediate',
      category: 'Cloud & DevOps',
      duration: '5 Modules • 10 Hours',
      rating: '4.9 ★ (980 students)',
      image: '☁️'
    },
    {
      id: 4,
      title: 'SQL, Snowflake & Big Data Pipeline Architecture',
      provider: 'Data Science Institute',
      level: 'Beginner to Advanced',
      category: 'Data & Analytics',
      duration: '7 Modules • 14 Hours',
      rating: '4.7 ★ (1,150 students)',
      image: '📊'
    }
  ];

  const handleEnroll = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId]);
    }
  };

  const filteredCourses = selectedCourseCategory === 'All' 
    ? coursesList 
    : coursesList.filter(item => item.category === selectedCourseCategory);

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/job skill.png') center/cover no-repeat fixed"
    }}>
      {/* Header */}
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
        <div style={{ maxWidth: '1360px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={onBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '0.6rem 1.1rem',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#FFFFFF',
              fontWeight: '700',
              fontSize: '0.9rem',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)'
            }}
          >
            <ArrowLeft size={18} /> Back to Portal
          </button>

          {/* Centered App Logo, Name & Tagline */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img 
                src="/logo.jpeg" 
                alt="SkilledIn Logo" 
                style={{ width: '42px', height: '42px', borderRadius: '12px', objectFit: 'cover', border: '2px solid rgba(255, 255, 255, 0.25)' }}
                onError={(e) => { e.target.src = '/logo.png'; }}
              />
              <h1 style={{ fontSize: '1.75rem', fontWeight: '900', margin: 0, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                SkilledIn
              </h1>
            </div>
            <p style={{ fontSize: '0.825rem', color: '#93C5FD', margin: 0, fontWeight: '500' }}>
              Where AI Meets Talent • Smart Career & Job Matching Platform
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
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
                cursor: 'pointer'
              }}
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main style={{ flex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem', boxSizing: 'border-box' }}>
        
        {/* Centered Feature Description */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(12px)',
          borderRadius: '28px',
          padding: '2.5rem',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: '#EFF6FF', borderRadius: '30px', color: '#2563EB', fontWeight: '800', fontSize: '0.875rem', marginBottom: '1rem' }}>
            <GraduationCap size={18} /> Skill Academy & Courses
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 1rem 0' }}>
            Learn New Skill
          </h2>

          <p style={{ fontSize: '1.2rem', color: '#334155', margin: '0 auto', maxWidth: '850px', lineHeight: '1.6', fontWeight: '600' }}>
            This feature enables job seeker to learn new skills and courses. Upskill with tailored course recommendations to boost your market salary and unlock enterprise job matches.
          </p>
        </div>

        {/* Course Category Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {['All', 'AI & Machine Learning', 'Web Development', 'Cloud & DevOps', 'Data & Analytics'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCourseCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '14px',
                border: 'none',
                background: selectedCourseCategory === cat ? '#2563EB' : 'rgba(255, 255, 255, 0.9)',
                color: selectedCourseCategory === cat ? '#FFFFFF' : '#334155',
                fontWeight: '700',
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filteredCourses.map(item => (
            <div key={item.id} style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '22px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '2.5rem' }}>{item.image}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#2563EB', background: '#EFF6FF', padding: '4px 10px', borderRadius: '8px' }}>
                    {item.level}
                  </span>
                </div>

                <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748B', marginBottom: '4px' }}>
                  {item.category} • {item.provider}
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0F172A', margin: '0 0 0.75rem 0', lineHeight: '1.35' }}>
                  {item.title}
                </h3>

                <div style={{ fontSize: '0.875rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={16} style={{ color: '#2563EB' }} /> {item.duration}
                  </span>
                  <span style={{ fontWeight: '700', color: '#D97706' }}>{item.rating}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid #E2E8F0' }}>
                <button 
                  onClick={() => handleEnroll(item.id)}
                  disabled={enrolledCourses.includes(item.id)}
                  style={{ 
                    width: '100%',
                    background: enrolledCourses.includes(item.id) ? '#16A34A' : 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)', 
                    color: '#FFFFFF', 
                    border: 'none', 
                    padding: '0.75rem 1.25rem', 
                    borderRadius: '12px', 
                    fontWeight: '800', 
                    fontSize: '0.95rem',
                    cursor: enrolledCourses.includes(item.id) ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  {enrolledCourses.includes(item.id) ? (
                    <> <CheckCircle2 size={18} /> Enrolled & Learning </>
                  ) : (
                    <> <PlayCircle size={18} /> Start Learning Course </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

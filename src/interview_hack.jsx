import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Zap, 
  CheckCircle2, 
  Sparkles, 
  MessageSquare, 
  Cpu, 
  Star, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';

export default function InterviewHack({ user, userProfile, onBack, onLogout }) {
  const [selectedHackCategory, setSelectedHackCategory] = useState('All');

  const hacksList = [
    {
      id: 1,
      category: 'System Design',
      title: 'The 4-Step Framework for Cracking Enterprise System Design Rounds',
      tip: 'Start by clarifying non-functional requirements (throughput, latency, availability). Define data model schemas before diving into microservices architecture.',
      difficulty: 'Advanced',
      readTime: '4 min read'
    },
    {
      id: 2,
      category: 'Coding & Algorithms',
      title: 'How to Communicate Your Thought Process Out Loud During Coding Assessments',
      tip: 'Never code in silence. State your brute force solution first, discuss time/space complexity (O(N)), and then optimize before typing syntax.',
      difficulty: 'Essential',
      readTime: '3 min read'
    },
    {
      id: 3,
      category: 'Behavioral Interviews',
      title: 'Mastering the STAR Method for Leadership & Conflict Questions',
      tip: 'Structure your story into Situation, Task, Action, and Result. Always conclude with quantifiable business impact and what you learned.',
      difficulty: 'Intermediate',
      readTime: '5 min read'
    },
    {
      id: 4,
      category: 'AI & LLM Questions',
      title: 'Top 5 LLM & Vector Database Questions Recruiters Ask in 2026',
      tip: 'Be prepared to explain RAG (Retrieval-Augmented Generation), chunking strategies, embeddings, and prompt engineering optimizations.',
      difficulty: 'Hot Topic',
      readTime: '6 min read'
    }
  ];

  const filteredHacks = selectedHackCategory === 'All' 
    ? hacksList 
    : hacksList.filter(item => item.category === selectedHackCategory);

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/job interview.jpg') center/cover no-repeat fixed"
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
            <Zap size={18} /> Interview Cracking Guide
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 1rem 0' }}>
            Interview Hack
          </h2>

          <p style={{ fontSize: '1.2rem', color: '#334155', margin: '0 auto', maxWidth: '850px', lineHeight: '1.6', fontWeight: '600' }}>
            This feature enables how to clear interviews. Learn proven strategies, system design blueprints, and AI-powered tips to clear recruiter interviews with confidence.
          </p>
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {['All', 'System Design', 'Coding & Algorithms', 'Behavioral Interviews', 'AI & LLM Questions'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedHackCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '14px',
                border: 'none',
                background: selectedHackCategory === cat ? '#2563EB' : 'rgba(255, 255, 255, 0.9)',
                color: selectedHackCategory === cat ? '#FFFFFF' : '#334155',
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

        {/* Interview Hacks Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filteredHacks.map(item => (
            <div key={item.id} style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '22px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#2563EB', background: '#EFF6FF', padding: '4px 12px', borderRadius: '10px', border: '1px solid #DBEAFE' }}>
                    {item.category}
                  </span>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#059669', background: '#DCFCE7', padding: '4px 10px', borderRadius: '8px' }}>
                    {item.difficulty}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0F172A', margin: '0 0 0.75rem 0', lineHeight: '1.35' }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, lineHeight: '1.5', background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  💡 <strong>Pro Tip:</strong> {item.tip}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid #E2E8F0', fontSize: '0.85rem', color: '#64748B' }}>
                <span>{item.readTime}</span>
                <button 
                  onClick={() => alert(`Practicing Hack: "${item.title}"`)}
                  style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)', color: '#FFFFFF', border: 'none', padding: '6px 14px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}
                >
                  Practice Hack
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

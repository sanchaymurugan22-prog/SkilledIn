import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Newspaper, 
  Globe, 
  TrendingUp, 
  Clock, 
  ArrowRight, 
  Bookmark, 
  Share2, 
  LogOut,
  Sparkles
} from 'lucide-react';

export default function BreakingNews({ user, userProfile, onBack, onLogout }) {
  const [newsCategory, setNewsCategory] = useState('All');

  const newsItems = [
    {
      id: 1,
      category: 'AI & Tech Hiring',
      tag: 'BREAKING',
      title: 'Global Tech Enterprises Launch Massive 2026 Hiring Drive for AI Agent Engineers',
      description: 'Demand for machine learning candidates with LLM architecture and autonomous agent experience has surged by 340% according to global talent data.',
      date: 'Aug 2, 2026',
      readTime: '3 min read',
      source: 'Global Tech Pulse',
      image: '🤖'
    },
    {
      id: 2,
      category: 'Job Market Insights',
      tag: 'HOT NEWS',
      title: 'Remote Developer Salaries Command 25% Premium Across Enterprise Tech Companies',
      description: 'Software engineering, cloud infrastructure, and cybersecurity roles continue to lead global compensation benchmarks in remote-first organizations.',
      date: 'Aug 1, 2026',
      readTime: '4 min read',
      source: 'Career Trends Today',
      image: '📊'
    },
    {
      id: 3,
      category: 'Industry Standards',
      tag: 'NEW',
      title: 'Semantic Vector Parsing Replaces Legacy Keyword ATS Scanners Worldwide',
      description: 'Major recruiters are phasing out exact keyword match scanners in favor of semantic AI parsing, boosting candidate interview rates by 3.2x.',
      date: 'Jul 31, 2026',
      readTime: '5 min read',
      source: 'AI Recruiters Journal',
      image: '📄'
    },
    {
      id: 4,
      category: 'Job Market Insights',
      tag: 'TRENDING',
      title: 'Top 10 Most In-Demand Developer Credentials Required by Enterprise Recruiters',
      description: 'From Vector Databases (Milvus, Pinecone) to React 19 & Next.js App Router, discover the exact tech stacks hiring managers are looking for.',
      date: 'Jul 29, 2026',
      readTime: '6 min read',
      source: 'Tech Market Wire',
      image: '🚀'
    }
  ];

  const filteredNews = newsCategory === 'All' 
    ? newsItems 
    : newsItems.filter(item => item.category === newsCategory);

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/news.jpg') center/cover no-repeat fixed"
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
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: '#FEF3C7', borderRadius: '30px', color: '#D97706', fontWeight: '800', fontSize: '0.875rem', marginBottom: '1rem' }}>
            <Newspaper size={18} /> World Job Market Updates
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 1rem 0' }}>
            Breaking News
          </h2>

          <p style={{ fontSize: '1.2rem', color: '#334155', margin: '0 auto', maxWidth: '850px', lineHeight: '1.6', fontWeight: '600' }}>
            This feature shows all the news and information happening in this world currently regarding jobs. Stay informed on global hiring drives, tech market updates, salary shifts, and career opportunities.
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {['All', 'AI & Tech Hiring', 'Job Market Insights', 'Industry Standards'].map(cat => (
            <button
              key={cat}
              onClick={() => setNewsCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '14px',
                border: 'none',
                background: newsCategory === cat ? '#2563EB' : 'rgba(255, 255, 255, 0.9)',
                color: newsCategory === cat ? '#FFFFFF' : '#334155',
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

        {/* News Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filteredNews.map(item => (
            <div key={item.id} style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '22px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '2.5rem' }}>{item.image}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#DC2626', background: '#FEE2E2', padding: '4px 10px', borderRadius: '8px' }}>
                    {item.tag}
                  </span>
                </div>

                <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#2563EB', marginBottom: '4px' }}>
                  {item.category} • {item.source}
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0F172A', margin: '0 0 0.75rem 0', lineHeight: '1.35' }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, lineHeight: '1.5' }}>
                  {item.description}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid #E2E8F0', fontSize: '0.825rem', color: '#64748B' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={14} /> {item.date} • {item.readTime}
                </span>
                <button 
                  onClick={() => alert(`Opening breaking news article: "${item.title}"`)}
                  style={{ background: 'transparent', border: 'none', color: '#2563EB', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  Read News <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

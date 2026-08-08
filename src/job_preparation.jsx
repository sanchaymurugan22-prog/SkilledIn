import React, { useState } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  Map, 
  CheckCircle2, 
  Target, 
  Sparkles, 
  BookOpen, 
  LogOut,
  ChevronRight
} from 'lucide-react';

export default function JobPreparation({ user, userProfile, onBack, onLogout }) {
  const [selectedTargetRole, setSelectedTargetRole] = useState('Senior Full Stack AI Developer');

  const roadmapSteps = [
    {
      step: 1,
      title: 'Resume & Portfolio Optimization',
      status: 'Completed',
      description: 'Audit technical resume with SkilledIn AI parser and format bullet points to pass 90%+ ATS filters.',
      timeframe: 'Week 1'
    },
    {
      step: 2,
      title: 'Core Technical Skill Mastery',
      status: 'In Progress',
      description: 'Master React 19, TypeScript, Next.js App Router, Node.js, and Vector Databases (Pinecone/Milvus).',
      timeframe: 'Week 2 - 4'
    },
    {
      step: 3,
      title: 'System Design & LLM Architecture Prep',
      status: 'Next Up',
      description: 'Practice high-scale system design patterns, API gateways, database sharding, and LLM fine-tuning concepts.',
      timeframe: 'Week 5 - 6'
    },
    {
      step: 4,
      title: 'Mock Interview & Recruiter Match Drive',
      status: 'Upcoming',
      description: 'Engage in live mock interviews and activate one-click recruiter matching on SkilledIn.',
      timeframe: 'Week 7 - 8'
    }
  ];

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/job prep.jpg') center/cover no-repeat fixed"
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
            <FileText size={18} /> Career Roadmap Generator
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 1rem 0' }}>
            Your Job Preparation
          </h2>

          <p style={{ fontSize: '1.2rem', color: '#334155', margin: '0 auto', maxWidth: '850px', lineHeight: '1.6', fontWeight: '600' }}>
            This feature enables the roadmap to how to get the desired job of the job seeker. Follow personalized step-by-step milestones to land your ideal role.
          </p>
        </div>

        {/* Target Role Selector */}
        <div style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '22px', padding: '1.5rem 2rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Target size={24} style={{ color: '#2563EB' }} />
            <div>
              <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '600' }}>Target Role Roadmap:</div>
              <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0F172A' }}>{selectedTargetRole}</div>
            </div>
          </div>

          <select
            value={selectedTargetRole}
            onChange={(e) => setSelectedTargetRole(e.target.value)}
            style={{ padding: '0.75rem 1.25rem', borderRadius: '12px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', cursor: 'pointer' }}
          >
            <option value="Senior Full Stack AI Developer">Senior Full Stack AI Developer</option>
            <option value="Lead DevOps & Cloud Engineer">Lead DevOps & Cloud Engineer</option>
            <option value="Data Science & ML Architect">Data Science & ML Architect</option>
          </select>
        </div>

        {/* Interactive Roadmap Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {roadmapSteps.map(step => (
            <div key={step.step} style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '22px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: step.status === 'Completed' ? '#16A34A' : step.status === 'In Progress' ? '#2563EB' : '#94A3B8', color: '#FFFFFF', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                {step.step}
              </div>

              <div style={{ flex: 1, minWidth: '260px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0F172A', margin: 0 }}>{step.title}</h3>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: step.status === 'Completed' ? '#15803D' : step.status === 'In Progress' ? '#2563EB' : '#475569', background: step.status === 'Completed' ? '#DCFCE7' : step.status === 'In Progress' ? '#EFF6FF' : '#F1F5F9', padding: '4px 10px', borderRadius: '8px' }}>
                    {step.status}
                  </span>
                </div>
                <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0, lineHeight: '1.5' }}>{step.description}</p>
              </div>

              <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '8px 16px', borderRadius: '12px', border: '1px solid #DBEAFE' }}>
                {step.timeframe}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

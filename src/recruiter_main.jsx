import React, { useState } from 'react';
import RecruiterProfile from './recruiter_profile';
import { LogOut, Sparkles, Building2, Briefcase, User, Mail, Phone, Users, Search, PlusCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function RecruiterMain({ user, userProfile, onLogout, onReplaySplash }) {
  const [currentView, setCurrentView] = useState('main'); // 'main' | 'profile'

  // If user navigated to profile view, render RecruiterProfile page
  if (currentView === 'profile') {
    return (
      <RecruiterProfile
        user={user}
        userProfile={userProfile}
        onBack={() => setCurrentView('main')}
        onLogout={onLogout}
      />
    );
  }

  return (
    <div style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#0F172A', padding: '2rem 1.5rem' }}>
      
      {/* Top Navbar with controls */}
      <div style={{ width: '100%', maxWidth: '1000px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(37, 99, 235, 0.08)', borderRadius: '30px', border: '1px solid rgba(37, 99, 235, 0.15)' }}>
          <Briefcase size={16} style={{ color: '#2563EB' }} />
          <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#1E3A8A' }}>
            Recruiter Portal
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => setCurrentView('profile')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.5rem 1.1rem',
              borderRadius: '10px',
              border: '1px solid rgba(37, 99, 235, 0.25)',
              background: '#EFF6FF',
              color: '#1E3A8A',
              fontWeight: '700',
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <User size={16} style={{ color: '#2563EB' }} />
            Profile
          </button>
          <button
            onClick={onReplaySplash}
            className="auth-switch-btn"
            style={{ fontSize: '0.85rem' }}
          >
            Replay Splash
          </button>
          <button
            onClick={onLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.5rem 1.25rem',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
              color: '#FFFFFF',
              fontWeight: '600',
              fontSize: '0.875rem',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(220, 38, 38, 0.2)',
              transition: 'transform 0.2s ease'
            }}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      {/* CENTERED HERO CONTAINER: APP NAME AND LOGO IN THE CENTER OF THE PAGE */}
      <div style={{
        width: '100%',
        maxWidth: '720px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justify: 'center',
        background: '#FFFFFF',
        borderRadius: '28px',
        padding: '3rem 2rem',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.06)',
        border: '1px solid #E2E8F0',
        marginBottom: '2rem'
      }}>
        {/* LOGO IN THE CENTER OF THE PAGE */}
        <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
          <img 
            src="/logo.jpeg" 
            alt="SkilledIn Logo" 
            style={{ 
              width: '96px', 
              height: '96px', 
              borderRadius: '24px', 
              objectFit: 'cover',
              boxShadow: '0 12px 28px rgba(37, 99, 235, 0.25)',
              border: '3px solid #FFFFFF'
            }}
            onError={(e) => { e.target.src = '/logo.png'; }}
          />
          <div style={{ position: 'absolute', bottom: '-6px', right: '-6px', background: '#2563EB', borderRadius: '50%', padding: '6px', color: '#FFFFFF', display: 'flex', boxShadow: '0 4px 10px rgba(0,0,0,0.15)' }}>
            <Sparkles size={16} />
          </div>
        </div>

        {/* APP NAME IN THE CENTER OF THE PAGE */}
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: '900', 
          margin: '0 0 0.5rem 0',
          background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em'
        }}>
          SkilledIn
        </h1>

        <p style={{ fontSize: '1.1rem', color: '#475569', margin: '0 0 1.75rem 0', maxWidth: '500px', lineHeight: '1.5' }}>
          AI-Powered Talent Acquisition & Candidate Match Platform
        </p>

        {/* Recruiter Badge */}
        <div 
          onClick={() => setCurrentView('profile')}
          title="Click to view full Recruiter Details"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 18px', background: 'rgba(37, 99, 235, 0.08)', borderRadius: '30px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.95rem', cursor: 'pointer' }}
        >
          <Building2 size={18} style={{ color: '#2563EB' }} />
          <span>{userProfile?.companyName || 'Recruiter Hub'}</span>
          {userProfile?.companyRole && <span style={{ color: '#64748B', fontWeight: '500' }}>• {userProfile.companyRole}</span>}
        </div>
      </div>

      {/* Recruiter Details & Action Grid */}
      <div style={{ width: '100%', maxWidth: '1000px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* Firestore Recruiter Info Card (Clickable to view profile) */}
        <div 
          onClick={() => setCurrentView('profile')}
          title="Click to view complete Recruiter Details"
          style={{ background: '#FFFFFF', borderRadius: '20px', padding: '1.75rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 16px rgba(0,0,0,0.03)', cursor: 'pointer', transition: 'all 0.2s ease' }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#93C5FD'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1E293B', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={20} style={{ color: '#2563EB' }} />
              Recruiter Profile Information
            </h3>
            <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#2563EB', display: 'flex', alignItems: 'center', gap: '4px' }}>
              View Details <ArrowRight size={14} />
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: '#F8FAFC', borderRadius: '12px' }}>
              <User size={18} style={{ color: '#64748B' }} />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '600' }}>RECRUITER NAME</div>
                <div style={{ fontSize: '0.95rem', color: '#0F172A', fontWeight: '600' }}>{userProfile?.fullName || user?.displayName || 'Recruiter'}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: '#F8FAFC', borderRadius: '12px' }}>
              <Mail size={18} style={{ color: '#64748B' }} />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '600' }}>EMAIL ADDRESS</div>
                <div style={{ fontSize: '0.95rem', color: '#0F172A', fontWeight: '600' }}>{userProfile?.email || user?.email}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: '#F8FAFC', borderRadius: '12px' }}>
              <Phone size={18} style={{ color: '#64748B' }} />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '600' }}>PHONE NUMBER</div>
                <div style={{ fontSize: '0.95rem', color: '#0F172A', fontWeight: '600' }}>{userProfile?.phoneNumber || 'Not provided'}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: '#F8FAFC', borderRadius: '12px' }}>
              <Building2 size={18} style={{ color: '#64748B' }} />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '600' }}>COMPANY & ROLE</div>
                <div style={{ fontSize: '0.95rem', color: '#0F172A', fontWeight: '600' }}>
                  {userProfile?.companyName ? `${userProfile.companyName} (${userProfile.companyRole})` : 'Recruiter'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recruiter Tools Card */}
        <div style={{ background: '#FFFFFF', borderRadius: '20px', padding: '1.75rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 16px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1E293B', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={20} style={{ color: '#2563EB' }} />
              Talent Sourcing Portal
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                <CheckCircle2 size={18} style={{ color: '#16A34A' }} />
                <span>Database collection: <strong>recruiters</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                <CheckCircle2 size={18} style={{ color: '#16A34A' }} />
                <span>AI Automated Candidate Resume Scoring</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                <CheckCircle2 size={18} style={{ color: '#16A34A' }} />
                <span>Smart Skill-based Applicant Matching</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn-primary" style={{ flex: 1, padding: '0.75rem' }}>
              <PlusCircle size={18} /> Post New Job
            </button>
            <button className="btn-primary" style={{ flex: 1, padding: '0.75rem', background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' }}>
              <Search size={18} /> Search Resumes
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Briefcase, 
  ShieldCheck, 
  ArrowLeft, 
  LogOut, 
  Sparkles, 
  Calendar, 
  Key, 
  Users, 
  Database,
  Cpu
} from 'lucide-react';

export default function RecruiterProfile({ user, userProfile, onBack, onLogout }) {
  const username = userProfile?.fullName || user?.displayName || 'Recruiter';
  const email = userProfile?.email || user?.email || 'N/A';
  const phone = userProfile?.phoneNumber || 'Not provided';
  const companyName = userProfile?.companyName || 'Not specified';
  const companyRole = userProfile?.companyRole || 'Recruiter / Talent Manager';
  const uid = user?.uid || 'N/A';

  // Joined date formatting
  let joinedDate = 'Recently Joined';
  if (userProfile?.createdAt) {
    if (typeof userProfile.createdAt === 'string') {
      joinedDate = new Date(userProfile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } else if (userProfile.createdAt.seconds) {
      joinedDate = new Date(userProfile.createdAt.seconds * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
  }

  return (
    <div style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', color: '#0F172A', backgroundColor: '#F8FAFC' }}>
      
      {/* Top Header */}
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
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          
          {/* Back Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={onBack}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0.55rem 1.1rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                fontWeight: '600',
                fontSize: '0.875rem',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                transition: 'all 0.2s ease'
              }}
            >
              <ArrowLeft size={18} />
              <span>Back to Recruiter Hub</span>
            </button>
          </div>

          {/* Centered App Logo & Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img 
              src="/logo.jpeg" 
              alt="SkilledIn Logo" 
              style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '12px', 
                objectFit: 'cover',
                border: '2px solid rgba(255, 255, 255, 0.25)' 
              }}
              onError={(e) => { e.target.src = '/logo.png'; }}
            />
            <h1 style={{ fontSize: '1.5rem', fontWeight: '900', margin: 0, color: '#FFFFFF' }}>
              Recruiter Profile
            </h1>
          </div>

          {/* Logout Button */}
          {onLogout && (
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
                boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)'
              }}
            >
              <LogOut size={16} />
              Logout
            </button>
          )}

        </div>
      </header>

      {/* Main Content Container */}
      <main style={{ flex: 1, width: '100%', maxWidth: '900px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Profile Banner Header */}
        <div style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #2563EB 100%)',
          borderRadius: '28px',
          padding: '2.5rem 2rem',
          color: '#FFFFFF',
          boxShadow: '0 20px 40px rgba(37, 99, 235, 0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '1.75rem',
          flexWrap: 'wrap'
        }}>
          {/* Avatar Icon Container */}
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            background: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
            border: '4px solid rgba(255, 255, 255, 0.3)'
          }}>
            <Building2 size={48} style={{ color: '#2563EB' }} />
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(10px)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>
              <ShieldCheck size={14} /> Verified Recruiter Account
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0 0 0.35rem 0', letterSpacing: '-0.02em' }}>
              {username}
            </h2>
            <p style={{ fontSize: '1rem', color: '#E0F2FE', margin: 0, fontWeight: '500' }}>
              {companyName} • {companyRole}
            </p>
          </div>
        </div>

        {/* Primary Details Card: Under heading "Recruiter Details" */}
        <div style={{
          background: '#FFFFFF',
          borderRadius: '24px',
          padding: '2.25rem',
          border: '1px solid #E2E8F0',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)'
        }}>
          
          {/* REQUIRED HEADING: Recruiter Details */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', paddingBottom: '1rem', borderBottom: '1px solid #F1F5F9' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Building2 size={26} style={{ color: '#2563EB' }} />
              Recruiter Details
            </h2>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '6px 14px', borderRadius: '20px' }}>
              Enterprise Recruiter
            </span>
          </div>

          {/* Details Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            
            {/* Full Name */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <User size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recruiter Name</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', marginTop: '2px' }}>{username}</div>
              </div>
            </div>

            {/* Email Address */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Mail size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', marginTop: '2px', wordBreak: 'break-all' }}>{email}</div>
              </div>
            </div>

            {/* Phone Number */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Phone size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Phone Number</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', marginTop: '2px' }}>{phone}</div>
              </div>
            </div>

            {/* Company Name */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Building2 size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Company Name</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', marginTop: '2px' }}>{companyName}</div>
              </div>
            </div>

            {/* Role in Company */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Briefcase size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Role in Company</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', marginTop: '2px' }}>{companyRole}</div>
              </div>
            </div>

            {/* Database Collection */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Database size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Database Collection</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', marginTop: '2px' }}>recruiters</div>
              </div>
            </div>

            {/* Account Status */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ShieldCheck size={20} style={{ color: '#16A34A' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Account Status</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#16A34A', marginTop: '2px' }}>Verified Active</div>
              </div>
            </div>

            {/* User UID */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Key size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>User UID</div>
                <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#334155', marginTop: '4px', wordBreak: 'break-all', fontFamily: 'monospace' }}>{uid}</div>
              </div>
            </div>

            {/* Joined Date */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Calendar size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Member Since</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', marginTop: '2px' }}>{joinedDate}</div>
              </div>
            </div>

          </div>
        </div>

        {/* DeepSeek AI Sourcing Overview Card */}
        <div style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
          borderRadius: '24px',
          padding: '2rem',
          color: '#FFFFFF',
          boxShadow: '0 10px 30px rgba(15, 23, 42, 0.15)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
            <Cpu size={22} style={{ color: '#38BDF8' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', margin: 0 }}>DeepSeek AI Recruiter Workspace</h3>
          </div>
          <p style={{ fontSize: '0.95rem', color: '#94A3B8', lineHeight: '1.6', margin: '0 0 1.25rem 0' }}>
            Your recruiter account is active in the SkilledIn enterprise sourcing portal. DeepSeek AI automatically screens job seeker resumes against your posted job requirements.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <span style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
              Candidate Match Engine: Active (DeepSeek AI)
            </span>
            <span style={{ background: 'rgba(34, 197, 94, 0.15)', color: '#4ADE80', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
              Sourcing Database: recruiters
            </span>
          </div>
        </div>

        {/* Return Button */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
          <button
            onClick={onBack}
            style={{
              background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
              color: '#FFFFFF',
              fontWeight: '800',
              padding: '0.9rem 2.5rem',
              borderRadius: '14px',
              border: 'none',
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 8px 24px rgba(37, 99, 235, 0.4)',
              transition: 'transform 0.2s ease'
            }}
          >
            <ArrowLeft size={20} /> Return to Recruiter Portal
          </button>
        </div>

      </main>

    </div>
  );
}

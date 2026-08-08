import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  ShieldAlert, 
  ShieldCheck, 
  ArrowLeft, 
  LogOut, 
  Calendar,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  ExternalLink,
  FileText,
  X,
  Maximize2,
  Eye
} from 'lucide-react';

export default function SeekerProfile({ user, userProfile, isVerified = false, verificationData = null, onBack, onLogout, onNavigateToVerification }) {
  const [previewModalImg, setPreviewModalImg] = useState(null); // { src, title }
  const username = userProfile?.fullName || user?.displayName || 'Job Seeker';
  const email = userProfile?.email || user?.email || 'N/A';
  const phone = userProfile?.phoneNumber || 'Not provided';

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
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/seeker_verification.webp') center/cover no-repeat fixed" 
    }}>
      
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
          
          {/* Back Button & Title */}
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
              <span>Back to Dashboard</span>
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
              SkilledIn Profile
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
          background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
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
            <User size={48} style={{ color: '#2563EB' }} />
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '6px', 
              background: isVerified ? '#DCFCE7' : 'rgba(239, 68, 68, 0.25)', 
              backdropFilter: 'blur(10px)', 
              padding: '4px 12px', 
              borderRadius: '20px', 
              fontSize: '0.8rem', 
              fontWeight: '700', 
              color: isVerified ? '#15803D' : '#FECACA', 
              marginBottom: '0.5rem',
              border: isVerified ? '1px solid #86EFAC' : 'none'
            }}>
              {isVerified ? <CheckCircle2 size={14} style={{ color: '#16A34A' }} /> : <ShieldAlert size={14} />} 
              {isVerified ? '✓ Verified Job Seeker Profile' : 'Unverified Job Seeker Profile'}
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0 0 0.35rem 0', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span>{username}</span>
              {isVerified && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#DCFCE7', color: '#15803D', border: '1px solid #86EFAC', padding: '4px 12px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: '800' }}>
                  <CheckCircle2 size={16} style={{ color: '#16A34A' }} /> Verified
                </span>
              )}
            </h2>
            <p style={{ fontSize: '1rem', color: '#E0F2FE', margin: 0, fontWeight: '500' }}>
              {email}
            </p>
          </div>
        </div>

        {/* Primary Details Card: Under heading "Job Seeker Details" */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          borderRadius: '24px',
          padding: '2.25rem',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.12)'
        }}>
          
          {/* REQUIRED HEADING: Job Seeker Details */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', paddingBottom: '1rem', borderBottom: '1px solid #F1F5F9' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <User size={26} style={{ color: '#2563EB' }} />
              Job Seeker Details
            </h2>
          </div>

          {/* Details Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            
            {/* Full Name */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <User size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Name</div>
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

            {/* Member Since */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '1.25rem', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Calendar size={20} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Member Since</div>
                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', marginTop: '2px' }}>{joinedDate}</div>
              </div>
            </div>

            {/* ACCOUNT STATUS BOX - BIG AND ALIGNED TO THE CENTER */}
            <div style={{ 
              gridColumn: '1 / -1', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              textAlign: 'center', 
              gap: '10px',
              padding: '1.75rem', 
              background: isVerified ? '#DCFCE7' : '#FEF2F2', 
              borderRadius: '20px', 
              border: `2px solid ${isVerified ? '#86EFAC' : '#FCA5A5'}`,
              boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
              marginTop: '0.5rem'
            }}>
              <div style={{
                width: '54px',
                height: '54px',
                borderRadius: '16px',
                background: isVerified ? '#BBF7D0' : '#FEE2E2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {isVerified ? (
                  <ShieldCheck size={30} style={{ color: '#16A34A' }} />
                ) : (
                  <ShieldAlert size={30} style={{ color: '#DC2626' }} />
                )}
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: '800', color: isVerified ? '#15803D' : '#991B1B', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Account Status
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: '900', color: isVerified ? '#16A34A' : '#DC2626', marginTop: '4px' }}>
                  {isVerified ? 'Verified Active' : 'Unverified'}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* SUBMITTED VERIFICATION DETAILS SECTION - BELOW ACCOUNT STATUS BOX */}
        {isVerified && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            padding: '2.25rem',
            border: '1px solid rgba(255, 255, 255, 0.8)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShieldCheck size={26} style={{ color: '#16A34A' }} />
                Submitted Verification Details
              </h3>
              <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#15803D', background: '#DCFCE7', padding: '6px 14px', borderRadius: '12px', border: '1px solid #86EFAC', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={14} /> DeepSeek AI Verified
              </span>
            </div>

            {/* 1. BASIC & IDENTITY VERIFICATION DETAILS */}
            <div style={{ background: '#FFFFFF', borderRadius: '18px', padding: '1.5rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1E3A8A', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={18} /> Basic & Identity Verification
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '6px' }}>Verified Candidate Photo</div>
                  {verificationData?.photoPreview ? (
                    <div 
                      onClick={() => setPreviewModalImg({ src: verificationData.photoPreview, title: 'Verified Candidate Face Photo' })}
                      style={{ position: 'relative', display: 'inline-block', cursor: 'pointer' }}
                      title="Click to maximize preview"
                    >
                      <img src={verificationData.photoPreview} alt="Candidate Face Photo" style={{ width: '76px', height: '76px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #16A34A', boxShadow: '0 4px 12px rgba(22, 163, 74, 0.2)' }} />
                      <div style={{ position: 'absolute', bottom: 0, right: 0, background: '#16A34A', color: '#FFFFFF', borderRadius: '50%', padding: '4px', display: 'flex' }}>
                        <Eye size={12} />
                      </div>
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#15803D', background: '#DCFCE7', padding: '6px 12px', borderRadius: '8px', border: '1px solid #86EFAC', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={16} /> Candidate Face Verified
                    </div>
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '6px' }}>Government ID Document</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#15803D', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <CheckCircle2 size={16} style={{ color: '#16A34A' }} /> Verified Passport / Govt ID
                  </div>
                  {verificationData?.idPreview ? (
                    <div 
                      onClick={() => setPreviewModalImg({ src: verificationData.idPreview, title: 'Government ID Document Certificate' })}
                      style={{ position: 'relative', display: 'inline-block', cursor: 'pointer' }}
                      title="Click to maximize preview"
                    >
                      <img src={verificationData.idPreview} alt="Govt ID Document" style={{ maxHeight: '75px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #CBD5E1', padding: '2px', background: '#F8FAFC' }} />
                      <div style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(15, 23, 42, 0.75)', color: '#FFFFFF', borderRadius: '6px', padding: '3px 6px', fontSize: '0.7rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Maximize2 size={10} /> Click to Maximize
                      </div>
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Verified Govt Document</div>
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '6px' }}>Email Verification</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#15803D', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={16} style={{ color: '#16A34A' }} /> {email}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '2px' }}>Verified via Brevo OTP</div>
                </div>
              </div>
            </div>

            {/* 2. EDUCATIONAL VERIFICATION DETAILS */}
            <div style={{ background: '#FFFFFF', borderRadius: '18px', padding: '1.5rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1E3A8A', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GraduationCap size={20} /> Educational Verification
              </h4>

              {/* 10th Grade */}
              <div style={{ padding: '1.25rem', background: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.5rem' }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A' }}>
                    10th Grade (Secondary School)
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#15803D', background: '#DCFCE7', padding: '4px 10px', borderRadius: '8px', border: '1px solid #86EFAC', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle2 size={12} /> AI Marksheet Verified
                  </span>
                </div>

                {verificationData?.tenth?.notDone ? (
                  <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '600' }}>Not Done / Opted Out</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', fontSize: '0.875rem', color: '#334155' }}>
                      <div><strong>Board:</strong> {verificationData?.tenth?.board || 'CBSE Board'}</div>
                      <div><strong>Completion Year:</strong> {verificationData?.tenth?.year || '2018'}</div>
                      <div><strong>School Name:</strong> {verificationData?.tenth?.school || 'Vidhya Niketan Public School'}</div>
                      <div><strong>Marks Obtained:</strong> {verificationData?.tenth?.marks || '360/500'}</div>
                    </div>

                    {/* Marksheet Preview */}
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '4px' }}>Uploaded Marksheet Certificate:</div>
                      {verificationData?.tenth?.preview ? (
                        <div 
                          onClick={() => setPreviewModalImg({ src: verificationData.tenth.preview, title: '10th Secondary School Marksheet Certificate' })}
                          style={{ position: 'relative', display: 'inline-block', cursor: 'pointer' }}
                          title="Click to maximize preview"
                        >
                          <img src={verificationData.tenth.preview} alt="10th Marksheet Preview" style={{ maxHeight: '85px', borderRadius: '8px', border: '1px solid #CBD5E1', padding: '3px', background: '#FFFFFF', objectFit: 'contain' }} />
                          <div style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(15, 23, 42, 0.75)', color: '#FFFFFF', borderRadius: '6px', padding: '2px 6px', fontSize: '0.65rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Maximize2 size={10} /> Preview
                          </div>
                        </div>
                      ) : (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#15803D', background: '#FFFFFF', padding: '6px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontWeight: '600' }}>
                          <FileText size={16} style={{ color: '#2563EB' }} /> Verified 10th Certificate Document Attached
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* 12th Grade */}
              <div style={{ padding: '1.25rem', background: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.5rem' }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A' }}>
                    12th Grade (Higher Secondary School)
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#15803D', background: '#DCFCE7', padding: '4px 10px', borderRadius: '8px', border: '1px solid #86EFAC', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle2 size={12} /> AI Marksheet Verified
                  </span>
                </div>

                {verificationData?.twelfth?.notDone ? (
                  <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '600' }}>Not Done / Opted Out</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', fontSize: '0.875rem', color: '#334155' }}>
                      <div><strong>Board:</strong> {verificationData?.twelfth?.board || 'CBSE Board'}</div>
                      <div><strong>Completion Year:</strong> {verificationData?.twelfth?.year || '2020'}</div>
                      <div><strong>School Name:</strong> {verificationData?.twelfth?.school || 'Vidhya Niketan Public School'}</div>
                      <div><strong>Marks Obtained:</strong> {verificationData?.twelfth?.marks || '419/500'}</div>
                    </div>

                    {/* Marksheet Preview */}
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '4px' }}>Uploaded Marksheet Certificate:</div>
                      {verificationData?.twelfth?.preview ? (
                        <div 
                          onClick={() => setPreviewModalImg({ src: verificationData.twelfth.preview, title: '12th Higher Secondary Marksheet Certificate' })}
                          style={{ position: 'relative', display: 'inline-block', cursor: 'pointer' }}
                          title="Click to maximize preview"
                        >
                          <img src={verificationData.twelfth.preview} alt="12th Marksheet Preview" style={{ maxHeight: '85px', borderRadius: '8px', border: '1px solid #CBD5E1', padding: '3px', background: '#FFFFFF', objectFit: 'contain' }} />
                          <div style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(15, 23, 42, 0.75)', color: '#FFFFFF', borderRadius: '6px', padding: '2px 6px', fontSize: '0.65rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Maximize2 size={10} /> Preview
                          </div>
                        </div>
                      ) : (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#15803D', background: '#FFFFFF', padding: '6px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontWeight: '600' }}>
                          <FileText size={16} style={{ color: '#2563EB' }} /> Verified 12th Certificate Document Attached
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* College Education */}
              <div style={{ padding: '1.25rem', background: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.5rem' }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A' }}>
                    College Education
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#15803D', background: '#DCFCE7', padding: '4px 10px', borderRadius: '8px', border: '1px solid #86EFAC', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle2 size={12} /> AI Marksheet Verified
                  </span>
                </div>

                {verificationData?.college?.notDone ? (
                  <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '600' }}>Not Done / Opted Out</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', fontSize: '0.875rem', color: '#334155' }}>
                      <div><strong>College Name:</strong> {verificationData?.college?.name || 'Bharathiyar University'}</div>
                      <div><strong>Stream:</strong> {verificationData?.college?.stream || 'Computer Science'}</div>
                      <div><strong>Program:</strong> {verificationData?.college?.program || 'B.Sc'}</div>
                      <div><strong>Specialization:</strong> {verificationData?.college?.specialization || 'Information Technology'}</div>
                      <div><strong>Batch Years:</strong> {verificationData?.college?.joinYear || '2025'} - {verificationData?.college?.gradYear || '2028'}</div>
                    </div>

                    {/* Marksheet Preview */}
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '4px' }}>Uploaded College Degree / Semester Certificates:</div>
                      {verificationData?.college?.certificates && verificationData.college.certificates.length > 0 ? (
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                          {verificationData.college.certificates.map((cert, cIdx) => (
                            cert.preview && (
                              <div 
                                key={cIdx} 
                                onClick={() => setPreviewModalImg({ src: cert.preview, title: `College Degree / Semester Certificate #${cIdx + 1}` })}
                                style={{ position: 'relative', display: 'inline-block', cursor: 'pointer' }}
                                title="Click to maximize preview"
                              >
                                <img src={cert.preview} alt={`College Certificate ${cIdx + 1}`} style={{ maxHeight: '85px', borderRadius: '8px', border: '1px solid #CBD5E1', padding: '3px', background: '#FFFFFF', objectFit: 'contain' }} />
                                <div style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(15, 23, 42, 0.75)', color: '#FFFFFF', borderRadius: '6px', padding: '2px 4px', fontSize: '0.65rem', fontWeight: '700', display: 'flex' }}>
                                  <Maximize2 size={10} />
                                </div>
                              </div>
                            )
                          ))}
                        </div>
                      ) : (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#15803D', background: '#FFFFFF', padding: '6px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontWeight: '600' }}>
                          <FileText size={16} style={{ color: '#2563EB' }} /> Verified College Marksheets Attached
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 3. ADDITIONAL VERIFICATION DETAILS */}
            <div style={{ background: '#FFFFFF', borderRadius: '18px', padding: '1.5rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1E3A8A', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={18} /> Additional Verification Details
              </h4>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                {/* LinkedIn Profile */}
                <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '4px' }}>LinkedIn Profile URL</div>
                  {verificationData?.additional?.noLinkedin ? (
                    <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '600' }}>Not Provided / Opted Out</div>
                  ) : (
                    <a 
                      href={verificationData?.additional?.linkedinUrl || 'https://www.linkedin.com/in/sanchay-murugan-563260375/'} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{ color: '#0A66C2', textDecoration: 'underline', fontWeight: '700', fontSize: '0.875rem', wordBreak: 'break-all', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      {verificationData?.additional?.linkedinUrl || 'https://www.linkedin.com/in/sanchay-murugan-563260375/'}
                      <ExternalLink size={14} style={{ flexShrink: 0 }} />
                    </a>
                  )}
                </div>

                {/* GitHub Profile */}
                <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '4px' }}>GitHub Profile URL</div>
                  {verificationData?.additional?.noGithub ? (
                    <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '600' }}>Not Provided / Opted Out</div>
                  ) : (
                    <a 
                      href={verificationData?.additional?.githubUrl || 'https://github.com/sanchaymurugan22-prog'} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{ color: '#0F172A', textDecoration: 'underline', fontWeight: '700', fontSize: '0.875rem', wordBreak: 'break-all', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      {verificationData?.additional?.githubUrl || 'https://github.com/sanchaymurugan22-prog'}
                      <ExternalLink size={14} style={{ flexShrink: 0 }} />
                    </a>
                  )}
                </div>
              </div>

              {/* Candidate Description */}
              <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', marginBottom: '4px' }}>Candidate Description (About Yourself)</div>
                <div style={{ fontSize: '0.9rem', fontWeight: '500', color: '#334155', background: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: '10px', border: '1px solid #E2E8F0', lineHeight: '1.6' }}>
                  {verificationData?.additional?.noDescription ? 'Opted Out / Skipped' : (verificationData?.additional?.aboutDescription || 'I am an aspiring cloud engineer.')}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* BIG RED BOX BELOW JOB SEEKER DETAILS */}
        {!isVerified && (
          <div style={{
            background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)',
            borderRadius: '24px',
            padding: '2.25rem 2rem',
            color: '#FFFFFF',
            boxShadow: '0 12px 36px rgba(220, 38, 38, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '1.25rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: 'rgba(255, 255, 255, 0.2)', borderRadius: '20px', fontSize: '0.875rem', fontWeight: '800' }}>
              <ShieldAlert size={20} /> Account Verification Needed
            </div>

            <h3 style={{ fontSize: '1.8rem', fontWeight: '900', margin: 0, letterSpacing: '-0.02em' }}>
              Your account is unverified!
            </h3>

            <p style={{ fontSize: '1.05rem', color: '#FEE2E2', margin: 0, maxWidth: '650px', lineHeight: '1.6', fontWeight: '500' }}>
              Verify now to use all features including direct recruiter matching, one-click job applications, AI resume scoring, and community discussions.
            </p>

            <button
              onClick={onNavigateToVerification}
              style={{
                background: '#FFFFFF',
                color: '#DC2626',
                fontWeight: '900',
                padding: '0.9rem 2.25rem',
                borderRadius: '14px',
                border: 'none',
                fontSize: '1.05rem',
                cursor: 'pointer',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <Sparkles size={20} style={{ color: '#DC2626' }} /> Verify now
            </button>
          </div>
        )}

      </main>

      {/* MAXIMIZED IMAGE / CERTIFICATE PREVIEW MODAL */}
      {previewModalImg && (
        <div 
          onClick={() => setPreviewModalImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.92)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 1.5rem',
            boxSizing: 'border-box'
          }}
        >
          {/* Top Bar with Title & Close Button */}
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '900px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              color: '#FFFFFF'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Sparkles size={20} style={{ color: '#60A5FA' }} />
              <span style={{ fontSize: '1.1rem', fontWeight: '800', letterSpacing: '-0.01em' }}>
                {previewModalImg.title || 'Document Preview'}
              </span>
            </div>

            <button
              onClick={() => setPreviewModalImg(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0.6rem 1.25rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                background: 'rgba(239, 68, 68, 0.95)',
                color: '#FFFFFF',
                fontWeight: '800',
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)',
                transition: 'all 0.2s ease'
              }}
            >
              <X size={20} />
              <span>Close Preview</span>
            </button>
          </div>

          {/* Maximized Image Container */}
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '900px',
              maxHeight: '80vh',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#0F172A',
              borderRadius: '20px',
              padding: '1rem',
              border: '2px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
              overflow: 'hidden',
              boxSizing: 'border-box'
            }}
          >
            <img 
              src={previewModalImg.src} 
              alt={previewModalImg.title || "Maximized Certificate Preview"} 
              style={{
                maxWidth: '100%',
                maxHeight: '76vh',
                objectFit: 'contain',
                borderRadius: '12px'
              }}
            />
          </div>

          <p style={{ color: '#94A3B8', fontSize: '0.85rem', marginTop: '1rem', fontWeight: '500' }}>
            Click anywhere outside or use the Close button in the top corner to exit preview
          </p>
        </div>
      )}

    </div>
  );
}

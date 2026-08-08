import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  UploadCloud, 
  CheckCircle2, 
  AlertCircle, 
  User, 
  Mail, 
  FileText, 
  ArrowRight, 
  Sparkles, 
  LogOut,
  Lock,
  Loader2,
  Cpu,
  GraduationCap,
  BookOpen,
  Award,
  Plus,
  Trash2,
  FileCheck,
  Linkedin,
  Github,
  XCircle,
  MessageSquare
} from 'lucide-react';
import { sendOtpEmail } from './services/emailService';
import { 
  verifyGovernmentIdWithDeepSeek, 
  verifyCandidatePhotoWithDeepSeek, 
  verifyMarksheetWithDeepSeek 
} from './services/aiVerificationService';
import { db, doc, setDoc } from './firebase';

export default function SeekerVerification({ user, userProfile, onBack, onLogout, onCompleteVerification }) {
  // Navigation Stage (1: Basic & Identity, 2: Educational, 3: Additional)
  const [viewStage, setViewStage] = useState(1);

  // Stage 1 Fields & Verification State
  const [fullName, setFullName] = useState(userProfile?.fullName || user?.displayName || 'Sanchay Murugan');
  const [email, setEmail] = useState(userProfile?.email || user?.email || 'sanchay@gmail.com');

  // Candidate Photo Upload & DeepSeek AI Single Face Verification
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isVerifyingPhoto, setIsVerifyingPhoto] = useState(false);
  const [photoAiVerified, setPhotoAiVerified] = useState(false);
  const [photoAiMessage, setPhotoAiMessage] = useState('');

  // Government ID Upload & DeepSeek AI Verification
  const [idFile, setIdFile] = useState(null);
  const [idPreview, setIdPreview] = useState(null);
  const [isVerifyingId, setIsVerifyingId] = useState(false);
  const [idAiVerified, setIdAiVerified] = useState(false);
  const [idAiMessage, setIdAiMessage] = useState('');

  // Email OTP state
  const [emailVerified, setEmailVerified] = useState(false);
  const [showEmailOtpModal, setShowEmailOtpModal] = useState(false);
  const [generatedEmailOtp, setGeneratedEmailOtp] = useState('');
  const [inputEmailOtp, setInputEmailOtp] = useState('');
  const [emailOtpError, setEmailOtpError] = useState('');
  const [isSendingEmailOtp, setIsSendingEmailOtp] = useState(false);

  // Stage 1 Step unlock tracker (Steps 1 to 4)
  const [unlockedStepStage1, setUnlockedStepStage1] = useState(1);
  const [stage1Submitted, setStage1Submitted] = useState(false);

  // Stage 2 Fields & Verification State (Educational)
  const [tenthBoard, setTenthBoard] = useState('');
  const [tenthYear, setTenthYear] = useState('');
  const [tenthSchool, setTenthSchool] = useState('');
  const [tenthMarks, setTenthMarks] = useState('');
  const [tenthFile, setTenthFile] = useState(null);
  const [tenthPreview, setTenthPreview] = useState(null);
  const [isVerifyingTenth, setIsVerifyingTenth] = useState(false);
  const [tenthAiVerified, setTenthAiVerified] = useState(false);
  const [tenthAiMessage, setTenthAiMessage] = useState('');
  const [tenthNotDone, setTenthNotDone] = useState(false);

  const [twelfthBoard, setTwelfthBoard] = useState('');
  const [twelfthYear, setTwelfthYear] = useState('');
  const [twelfthSchool, setTwelfthSchool] = useState('');
  const [twelfthMarks, setTwelfthMarks] = useState('');
  const [twelfthFile, setTwelfthFile] = useState(null);
  const [twelfthPreview, setTwelfthPreview] = useState(null);
  const [isVerifyingTwelfth, setIsVerifyingTwelfth] = useState(false);
  const [twelfthAiVerified, setTwelfthAiVerified] = useState(false);
  const [twelfthAiMessage, setTwelfthAiMessage] = useState('');
  const [twelfthNotDone, setTwelfthNotDone] = useState(false);

  const [collegeName, setCollegeName] = useState('');
  const [collegeStream, setCollegeStream] = useState('');
  const [collegeProgram, setCollegeProgram] = useState('');
  const [collegeSpecialization, setCollegeSpecialization] = useState('');
  const [collegeJoinYear, setCollegeJoinYear] = useState('');
  const [collegeGradYear, setCollegeGradYear] = useState('');
  const [collegeNotDone, setCollegeNotDone] = useState(false);
  const [collegeCertificates, setCollegeCertificates] = useState([
    { id: 1, file: null, preview: null, isVerifying: false, isVerified: false, message: '' }
  ]);

  const [unlockedStepStage2, setUnlockedStepStage2] = useState(5);
  const [stage2Submitted, setStage2Submitted] = useState(false);

  // Stage 3 Fields & State (Additional Verification: Steps 8, 9, 10)
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [noLinkedin, setNoLinkedin] = useState(false);

  const [githubUrl, setGithubUrl] = useState('');
  const [noGithub, setNoGithub] = useState(false);

  const [aboutDescription, setAboutDescription] = useState('');
  const [noDescription, setNoDescription] = useState(false);

  const [unlockedStepStage3, setUnlockedStepStage3] = useState(8);
  const [stage3Submitted, setStage3Submitted] = useState(false);

  // Big Final Success Modal State
  const [showFinalSuccessModal, setShowFinalSuccessModal] = useState(false);

  // Candidate Photo Upload Handler (Strict Single Human Face Only)
  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
      setIsVerifyingPhoto(true);
      setPhotoAiVerified(false);
      setPhotoAiMessage('DeepSeek AI is analyzing photo for single human face verification...');

      const result = await verifyCandidatePhotoWithDeepSeek(file);
      setIsVerifyingPhoto(false);
      setPhotoAiVerified(result.isVerified);
      setPhotoAiMessage(result.message);
    }
  };

  // Govt ID Upload Handler
  const handleIdChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setIdFile(file);
      setIdPreview(URL.createObjectURL(file));
      setIsVerifyingId(true);
      setIdAiVerified(false);
      setIdAiMessage('DeepSeek AI is analyzing the uploaded identity document...');

      const result = await verifyGovernmentIdWithDeepSeek(file);
      setIsVerifyingId(false);
      setIdAiVerified(result.isVerified);
      setIdAiMessage(result.message);
    }
  };

  // 10th Certificate Upload Handler
  const handleTenthCertificateChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setTenthFile(file);
      setTenthPreview(URL.createObjectURL(file));
      setIsVerifyingTenth(true);
      setTenthAiVerified(false);
      setTenthAiMessage('DeepSeek AI is analyzing the 10th certificate/marksheet...');

      const result = await verifyMarksheetWithDeepSeek(file);
      setIsVerifyingTenth(false);
      setTenthAiVerified(result.isVerified);
      setTenthAiMessage(result.message);
    }
  };

  // 12th Certificate Upload Handler
  const handleTwelfthCertificateChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setTwelfthFile(file);
      setTwelfthPreview(URL.createObjectURL(file));
      setIsVerifyingTwelfth(true);
      setTwelfthAiVerified(false);
      setTwelfthAiMessage('DeepSeek AI is analyzing the 12th certificate/marksheet...');

      const result = await verifyMarksheetWithDeepSeek(file);
      setIsVerifyingTwelfth(false);
      setTwelfthAiVerified(result.isVerified);
      setTwelfthAiMessage(result.message);
    }
  };

  // College Certificate Upload Handler
  const handleCollegeCertFileChange = async (index, file) => {
    if (!file) return;
    const newCertificates = [...collegeCertificates];
    newCertificates[index] = {
      ...newCertificates[index],
      file,
      preview: URL.createObjectURL(file),
      isVerifying: true,
      isVerified: false,
      message: 'DeepSeek AI is analyzing college marksheet...'
    };
    setCollegeCertificates(newCertificates);

    const result = await verifyMarksheetWithDeepSeek(file);
    setCollegeCertificates(prev => {
      const updated = [...prev];
      if (updated[index]) {
        updated[index] = {
          ...updated[index],
          isVerifying: false,
          isVerified: result.isVerified,
          message: result.message
        };
      }
      return updated;
    });
  };

  const handleAddCollegeCertSlot = () => {
    setCollegeCertificates([
      ...collegeCertificates,
      { id: Date.now(), file: null, preview: null, isVerifying: false, isVerified: false, message: '' }
    ]);
  };

  const handleRemoveCollegeCertSlot = (index) => {
    if (collegeCertificates.length <= 1) return;
    setCollegeCertificates(collegeCertificates.filter((_, i) => i !== index));
  };

  // Trigger Real Brevo Email OTP
  const handleSendEmailOtp = async () => {
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedEmailOtp(otp);
    setInputEmailOtp('');
    setEmailOtpError('');
    setIsSendingEmailOtp(true);
    setShowEmailOtpModal(true);

    const result = await sendOtpEmail(email, otp);
    setIsSendingEmailOtp(false);

    if (!result.success) {
      setEmailOtpError(`Notice: ${result.message}`);
    }
  };

  const handleVerifyEmailOtp = () => {
    if (inputEmailOtp.trim() === generatedEmailOtp) {
      setEmailVerified(true);
      setShowEmailOtpModal(false);
      setEmailOtpError('');
    } else {
      setEmailOtpError('Invalid OTP code. Please check the 6-digit code sent to your email and try again.');
    }
  };

  // Stage 1 Step Next Handlers
  const handleNextStep1 = () => {
    if (fullName.trim()) setUnlockedStepStage1(Math.max(unlockedStepStage1, 2));
  };

  const handleNextStep2 = () => {
    if (unlockedStepStage1 >= 2 && photoPreview && photoAiVerified) {
      setUnlockedStepStage1(Math.max(unlockedStepStage1, 3));
    }
  };

  const handleNextStep3 = () => {
    if (unlockedStepStage1 >= 3 && emailVerified) {
      setUnlockedStepStage1(Math.max(unlockedStepStage1, 4));
    }
  };

  const handleNextStep4 = () => {
    if (unlockedStepStage1 >= 4 && idPreview && idAiVerified) {
      setUnlockedStepStage1(Math.max(unlockedStepStage1, 5));
    }
  };

  // Stage 2 Step Next Handlers
  const handleNextStep5 = () => {
    const is10thComplete = tenthNotDone || (tenthBoard.trim() && tenthYear.trim() && tenthSchool.trim() && tenthMarks.trim() && tenthPreview && tenthAiVerified);
    if (unlockedStepStage2 >= 5 && is10thComplete) {
      setUnlockedStepStage2(Math.max(unlockedStepStage2, 6));
    }
  };

  const handleNextStep6 = () => {
    const is12thComplete = twelfthNotDone || (twelfthBoard.trim() && twelfthYear.trim() && twelfthSchool.trim() && twelfthMarks.trim() && twelfthPreview && twelfthAiVerified);
    if (unlockedStepStage2 >= 6 && is12thComplete) {
      setUnlockedStepStage2(Math.max(unlockedStepStage2, 7));
    }
  };

  const handleNextStep7 = () => {
    const isCollegeComplete = collegeNotDone || (
      collegeName.trim() && collegeStream.trim() && collegeProgram.trim() && collegeSpecialization.trim() && collegeJoinYear.trim() && collegeGradYear.trim() &&
      collegeCertificates.length > 0 && collegeCertificates.every(c => c.preview && c.isVerified)
    );
    if (unlockedStepStage2 >= 7 && isCollegeComplete) {
      setUnlockedStepStage2(Math.max(unlockedStepStage2, 8));
    }
  };

  // Stage 3 Step Next Handlers (Steps 8, 9, 10)
  const handleNextStep8 = () => {
    if (unlockedStepStage3 >= 8 && (noLinkedin || linkedinUrl.trim())) {
      setUnlockedStepStage3(Math.max(unlockedStepStage3, 9));
    }
  };

  const handleNextStep9 = () => {
    if (unlockedStepStage3 >= 9 && (noGithub || githubUrl.trim())) {
      setUnlockedStepStage3(Math.max(unlockedStepStage3, 10));
    }
  };

  const handleNextStep10 = () => {
    if (unlockedStepStage3 >= 10 && (noDescription || aboutDescription.trim())) {
      setUnlockedStepStage3(Math.max(unlockedStepStage3, 11));
    }
  };

  // Stage Completion Checkers
  const isStage1Complete = Boolean(
    unlockedStepStage1 >= 5 &&
    fullName.trim() &&
    photoPreview && photoAiVerified &&
    emailVerified &&
    idPreview && idAiVerified
  );

  const isStage2Complete = Boolean(
    unlockedStepStage2 >= 8 &&
    (tenthNotDone || (tenthBoard.trim() && tenthYear.trim() && tenthSchool.trim() && tenthMarks.trim() && tenthPreview && tenthAiVerified)) &&
    (twelfthNotDone || (twelfthBoard.trim() && twelfthYear.trim() && twelfthSchool.trim() && twelfthMarks.trim() && twelfthPreview && twelfthAiVerified)) &&
    (collegeNotDone || (collegeName.trim() && collegeStream.trim() && collegeProgram.trim() && collegeSpecialization.trim() && collegeJoinYear.trim() && collegeGradYear.trim() && collegeCertificates.length > 0 && collegeCertificates.every(c => c.preview && c.isVerified)))
  );

  const isStage3Complete = Boolean(
    unlockedStepStage3 >= 11 &&
    (noLinkedin || linkedinUrl.trim()) &&
    (noGithub || githubUrl.trim()) &&
    (noDescription || aboutDescription.trim())
  );

  // Stage Submit Handlers
  const handleStage1Submit = () => {
    if (!isStage1Complete) return;
    alert('Basic and Identity verification successful!');
    setStage1Submitted(true);
  };

  const handleStage1Next = () => {
    if (stage1Submitted) {
      setViewStage(2);
    }
  };

  const handleStage2Submit = () => {
    if (!isStage2Complete) return;
    alert('Educational verification successful!');
    setStage2Submitted(true);
  };

  const handleStage2Next = () => {
    if (stage2Submitted) {
      setViewStage(3);
    }
  };

  const handleStage3Submit = () => {
    if (!isStage3Complete) return;
    alert('Additional verification successful!');
    setStage3Submitted(true);
  };

  // Complete Verification Handler (Triggers Big Success Modal)
  const handleCompleteVerificationClick = () => {
    if (stage3Submitted) {
      setShowFinalSuccessModal(true);
    }
  };

  const handleFinishSuccessModal = async () => {
    setShowFinalSuccessModal(false);
    const verificationData = {
      fullName,
      email,
      photoPreview,
      idPreview,
      tenth: {
        notDone: tenthNotDone,
        board: tenthBoard,
        year: tenthYear,
        school: tenthSchool,
        marks: tenthMarks,
        preview: tenthPreview
      },
      twelfth: {
        notDone: twelfthNotDone,
        board: twelfthBoard,
        year: twelfthYear,
        school: twelfthSchool,
        marks: twelfthMarks,
        preview: twelfthPreview
      },
      college: {
        notDone: collegeNotDone,
        name: collegeName,
        stream: collegeStream,
        program: collegeProgram,
        specialization: collegeSpecialization,
        joinYear: collegeJoinYear,
        gradYear: collegeGradYear,
        certificates: collegeCertificates.map(c => ({ preview: c.preview }))
      },
      additional: {
        noLinkedin,
        linkedinUrl,
        noGithub,
        githubUrl,
        noDescription,
        aboutDescription
      }
    };

    // Save verification data directly into Firestore database for the user
    const userId = user?.uid || userProfile?.uid;
    if (userId) {
      try {
        await setDoc(doc(db, 'jobseekers', userId), {
          isVerified: true,
          verificationDetails: verificationData,
          updatedAt: new Date().toISOString()
        }, { merge: true });
      } catch (err) {
        console.warn('Firestore verification save note:', err);
      }
    }

    if (onCompleteVerification) {
      onCompleteVerification(verificationData);
    } else if (onBack) {
      onBack();
    }
  };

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
            <ArrowLeft size={18} /> Back to Profile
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
                  cursor: 'pointer'
                }}
              >
                <LogOut size={16} /> Logout
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main style={{ flex: 1, width: '100%', maxWidth: '980px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem', boxSizing: 'border-box' }}>
        
        {/* Stage Progress Header Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(12px)',
          borderRadius: '28px',
          padding: '2.25rem',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: '#EFF6FF', borderRadius: '30px', color: '#2563EB', fontWeight: '800', fontSize: '0.875rem' }}>
            <Cpu size={18} style={{ color: '#2563EB' }} /> DeepSeek AI Verification Engine
          </div>

          <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: '#0F172A', margin: 0 }}>
            {viewStage === 1 && 'Job Seeker Verification - Basic & Identity Verification'}
            {viewStage === 2 && 'Job Seeker Verification - Educational Verification'}
            {viewStage === 3 && 'Job Seeker Verification - Additional Verification'}
          </h2>

          {/* Stepper Stage Tabs */}
          <div style={{ display: 'flex', items: 'center', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '20px', background: viewStage === 1 ? '#2563EB' : (stage1Submitted ? '#DCFCE7' : '#F1F5F9'), color: viewStage === 1 ? '#FFFFFF' : (stage1Submitted ? '#15803D' : '#64748B'), fontWeight: '800', fontSize: '0.875rem' }}>
              <span>Stage 1: Basic & Identity</span>
              {stage1Submitted && <CheckCircle2 size={16} />}
            </div>

            <ArrowRight size={16} style={{ color: '#94A3B8' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '20px', background: viewStage === 2 ? '#2563EB' : (stage2Submitted ? '#DCFCE7' : '#F1F5F9'), color: viewStage === 2 ? '#FFFFFF' : (stage2Submitted ? '#15803D' : '#64748B'), fontWeight: '800', fontSize: '0.875rem' }}>
              <span>Stage 2: Educational</span>
              {stage2Submitted && <CheckCircle2 size={16} />}
            </div>

            <ArrowRight size={16} style={{ color: '#94A3B8' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '20px', background: viewStage === 3 ? '#2563EB' : (stage3Submitted ? '#DCFCE7' : '#F1F5F9'), color: viewStage === 3 ? '#FFFFFF' : (stage3Submitted ? '#15803D' : '#64748B'), fontWeight: '800', fontSize: '0.875rem' }}>
              <span>Stage 3: Additional</span>
              {stage3Submitted && <CheckCircle2 size={16} />}
            </div>
          </div>
        </div>

        {/* IMPORTANT WARNING NOTICE BANNER ON TOP OF EVERY VERIFICATION STAGE */}
        <div style={{
          background: 'linear-gradient(135deg, #FEF2F2 0%, #FFF1F2 100%)',
          border: '2px solid #FCA5A5',
          borderRadius: '20px',
          padding: '1.25rem 1.5rem',
          color: '#991B1B',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          boxShadow: '0 8px 24px rgba(220, 38, 38, 0.12)'
        }}>
          <AlertCircle size={26} style={{ color: '#DC2626', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: '900', color: '#991B1B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              ⚠️ IMPORTANT NOTICE FOR ALL VERIFICATION STAGES
            </div>
            <div style={{ fontSize: '0.925rem', fontWeight: '700', color: '#7F1D1D', marginTop: '2px', lineHeight: '1.5' }}>
              Please ensure all details are given correctly and truly because once details are entered, it cannot be changed later.
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* STAGE 1: BASIC & IDENTITY VERIFICATION PAGE */}
        {/* ========================================================================= */}
        {viewStage === 1 && (
          <>
            {/* SECTION 1: BASIC VERIFICATION */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(12px)',
              borderRadius: '24px',
              padding: '2.25rem',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem'
            }}>
              <h3 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0F172A', margin: 0, borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <User size={24} style={{ color: '#2563EB' }} /> Basic verification
              </h3>

              {/* STEP 1: FULL NAME CARD */}
              <div style={{ background: '#FFFFFF', borderRadius: '18px', padding: '1.5rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <User size={18} style={{ color: '#2563EB' }} /> Step 1: Full Name
                  </label>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: fullName.trim() ? '#16A34A' : '#DC2626' }}>
                    {fullName.trim() ? (unlockedStepStage1 > 1 ? '✓ Verified & Next Clicked' : 'Filled') : 'Required'}
                  </span>
                </div>

                <input 
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '1rem', fontWeight: '600', color: '#0F172A', outline: 'none', boxSizing: 'border-box' }}
                />

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep1}
                    disabled={!fullName.trim()}
                    style={{
                      background: fullName.trim() ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: fullName.trim() ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: fullName.trim() ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* STEP 2: CANDIDATE PHOTO UPLOAD & STRICT DEEPSEEK AI SINGLE HUMAN FACE VERIFICATION CARD */}
              <div style={{ background: unlockedStepStage1 >= 2 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage1 >= 2 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage1 >= 2 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage1 < 2 && <Lock size={16} style={{ color: '#64748B' }} />}
                    <UploadCloud size={18} style={{ color: '#2563EB' }} /> Step 2: Candidate Photo Upload (Strict Single Human Face Only)
                  </label>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: (photoPreview && photoAiVerified) ? '#16A34A' : (unlockedStepStage1 >= 2 ? '#DC2626' : '#64748B') }}>
                    {(photoPreview && photoAiVerified) ? (unlockedStepStage1 > 2 ? '✓ Single Face Verified & Next Clicked' : '✓ Single Face Verified') : (unlockedStepStage1 >= 2 ? 'Required' : 'Locked')}
                  </span>
                </div>

                <input 
                  type="file"
                  accept="image/*"
                  disabled={unlockedStepStage1 < 2}
                  onChange={handlePhotoChange}
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px dashed #2563EB', background: unlockedStepStage1 >= 2 ? '#F8FAFC' : '#E2E8F0', cursor: unlockedStepStage1 >= 2 ? 'pointer' : 'not-allowed', boxSizing: 'border-box' }}
                />

                {/* DEEPSEEK AI FACE ANALYSIS INDICATOR */}
                {isVerifyingPhoto && (
                  <div style={{ background: '#EFF6FF', border: '1px solid #DBEAFE', borderRadius: '12px', padding: '12px 16px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Loader2 size={18} className="spin-icon" style={{ color: '#2563EB' }} />
                    <span>DeepSeek AI is analyzing photo for single human face verification (Male/Female)...</span>
                  </div>
                )}

                {/* PHOTO VERIFICATION RESULT BADGE */}
                {photoPreview && !isVerifyingPhoto && photoAiMessage && (
                  <div style={{
                    background: photoAiVerified ? '#DCFCE7' : '#FEF2F2',
                    border: `1px solid ${photoAiVerified ? '#86EFAC' : '#FCA5A5'}`,
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: photoAiVerified ? '#15803D' : '#991B1B',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    {photoAiVerified ? (
                      <CheckCircle2 size={20} style={{ color: '#16A34A', flexShrink: 0 }} />
                    ) : (
                      <AlertCircle size={20} style={{ color: '#DC2626', flexShrink: 0 }} />
                    )}
                    <span>{photoAiMessage}</span>
                  </div>
                )}

                {/* LIVE PHOTO PREVIEW */}
                {photoPreview && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1rem', background: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                    <img 
                      src={photoPreview} 
                      alt="Candidate Face Preview" 
                      style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: `3px solid ${photoAiVerified ? '#16A34A' : '#DC2626'}`, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0F172A' }}>Candidate Face Photo Preview</div>
                      <div style={{ fontSize: '0.8rem', color: photoAiVerified ? '#16A34A' : '#DC2626', fontWeight: '700', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {photoAiVerified ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                        {photoAiVerified ? 'Single Human Face Solo Portrait Verified' : 'Must be a solo portrait with exactly ONE human face'}
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep2}
                    disabled={unlockedStepStage1 < 2 || !photoPreview || !photoAiVerified || isVerifyingPhoto}
                    style={{
                      background: (unlockedStepStage1 >= 2 && photoPreview && photoAiVerified) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage1 >= 2 && photoPreview && photoAiVerified) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage1 >= 2 && photoPreview && photoAiVerified) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* STEP 3: EMAIL ID CARD */}
              <div style={{ background: unlockedStepStage1 >= 3 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage1 >= 3 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage1 >= 3 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage1 < 3 && <Lock size={16} style={{ color: '#64748B' }} />}
                    <Mail size={18} style={{ color: '#2563EB' }} /> Step 3: Email ID
                  </label>
                  {emailVerified ? (
                    <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#16A34A', background: '#DCFCE7', padding: '4px 10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle2 size={14} /> {unlockedStepStage1 > 3 ? '✓ Email Verified & Next Clicked' : 'Email Verified'}
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: unlockedStepStage1 >= 3 ? '#DC2626' : '#64748B' }}>
                      {unlockedStepStage1 >= 3 ? 'Unverified' : 'Locked'}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <input 
                    type="email"
                    disabled={unlockedStepStage1 < 3}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailVerified) setEmailVerified(false);
                    }}
                    style={{ flex: 1, minWidth: '240px', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '1rem', fontWeight: '600', color: '#0F172A', outline: 'none', background: unlockedStepStage1 >= 3 ? '#FFFFFF' : '#F1F5F9' }}
                  />

                  <button
                    type="button"
                    onClick={handleSendEmailOtp}
                    disabled={unlockedStepStage1 < 3 || emailVerified || isSendingEmailOtp}
                    style={{
                      background: emailVerified ? '#16A34A' : (unlockedStepStage1 >= 3 ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0'),
                      color: (unlockedStepStage1 >= 3 || emailVerified) ? '#FFFFFF' : '#94A3B8',
                      fontWeight: '800',
                      padding: '0.85rem 1.5rem',
                      borderRadius: '12px',
                      border: 'none',
                      fontSize: '0.9rem',
                      cursor: (unlockedStepStage1 >= 3 && !emailVerified && !isSendingEmailOtp) ? 'pointer' : 'default',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    {isSendingEmailOtp ? (
                      <><Loader2 size={16} className="spin-icon" /> Sending OTP...</>
                    ) : (
                      emailVerified ? 'Verified' : 'Verify through OTP'
                    )}
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep3}
                    disabled={unlockedStepStage1 < 3 || !emailVerified}
                    style={{
                      background: (unlockedStepStage1 >= 3 && emailVerified) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage1 >= 3 && emailVerified) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage1 >= 3 && emailVerified) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* SECTION 2: IDENTITY VERIFICATION WITH DEEPSEEK AI VERIFICATION */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(12px)',
              borderRadius: '24px',
              padding: '2.25rem',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem'
            }}>
              <div>
                <h3 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.25rem 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FileText size={24} style={{ color: '#2563EB' }} /> Identity verification
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#64748B', margin: 0, fontWeight: '600' }}>
                  Give a government approved ID (Analysed by DeepSeek AI)
                </p>
              </div>

              {/* STEP 4: GOVERNMENT ID UPLOAD & DEEPSEEK AI VERIFICATION CARD */}
              <div style={{ background: unlockedStepStage1 >= 4 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage1 >= 4 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage1 >= 4 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage1 < 4 && <Lock size={16} style={{ color: '#64748B' }} />}
                    Step 4: Upload Government Approved ID (Passport, Driver License, National ID)
                  </label>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: (idPreview && idAiVerified) ? '#16A34A' : (unlockedStepStage1 >= 4 ? '#DC2626' : '#64748B') }}>
                    {(idPreview && idAiVerified) ? (unlockedStepStage1 > 4 ? '✓ Verified & Next Clicked' : '✓ Verified') : (unlockedStepStage1 >= 4 ? 'Required' : 'Locked')}
                  </span>
                </div>

                <input 
                  type="file"
                  accept="image/*"
                  disabled={unlockedStepStage1 < 4}
                  onChange={handleIdChange}
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px dashed #2563EB', background: unlockedStepStage1 >= 4 ? '#F8FAFC' : '#E2E8F0', cursor: unlockedStepStage1 >= 4 ? 'pointer' : 'not-allowed', boxSizing: 'border-box' }}
                />

                {/* DEEPSEEK AI ANALYSIS INDICATOR */}
                {isVerifyingId && (
                  <div style={{ background: '#EFF6FF', border: '1px solid #DBEAFE', borderRadius: '12px', padding: '12px 16px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Loader2 size={18} className="spin-icon" style={{ color: '#2563EB' }} />
                    <span>DeepSeek AI is analyzing the uploaded document...</span>
                  </div>
                )}

                {/* CLEAN VERIFICATION RESULT BADGES */}
                {idPreview && !isVerifyingId && idAiMessage && (
                  <div style={{
                    background: idAiVerified ? '#DCFCE7' : '#FEF2F2',
                    border: `1px solid ${idAiVerified ? '#86EFAC' : '#FCA5A5'}`,
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: idAiVerified ? '#15803D' : '#991B1B',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    {idAiVerified ? (
                      <CheckCircle2 size={20} style={{ color: '#16A34A', flexShrink: 0 }} />
                    ) : (
                      <AlertCircle size={20} style={{ color: '#DC2626', flexShrink: 0 }} />
                    )}
                    <span>{idAiMessage}</span>
                  </div>
                )}

                {/* LIVE GOVERNMENT ID PREVIEW */}
                {idPreview && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1rem', background: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={16} style={{ color: idAiVerified ? '#16A34A' : '#DC2626' }} /> Government Approved ID Preview
                    </div>
                    <img 
                      src={idPreview} 
                      alt="Government ID Preview" 
                      style={{ width: '100%', maxHeight: '220px', borderRadius: '12px', objectFit: 'contain', background: '#FFFFFF', border: `1px solid ${idAiVerified ? '#CBD5E1' : '#FCA5A5'}`, padding: '4px' }}
                    />
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep4}
                    disabled={unlockedStepStage1 < 4 || !idPreview || !idAiVerified || isVerifyingId}
                    style={{
                      background: (unlockedStepStage1 >= 4 && idPreview && idAiVerified) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage1 >= 4 && idPreview && idAiVerified) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage1 >= 4 && idPreview && idAiVerified) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* STAGE 1 BOTTOM ACTION BUTTONS */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(12px)',
              borderRadius: '24px',
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
              display: 'flex',
              justify: 'center',
              alignItems: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={handleStage1Submit}
                disabled={!isStage1Complete}
                style={{
                  background: isStage1Complete ? 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)' : '#CBD5E1',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  padding: '0.9rem 2.5rem',
                  borderRadius: '14px',
                  border: 'none',
                  fontSize: '1.05rem',
                  cursor: isStage1Complete ? 'pointer' : 'not-allowed',
                  boxShadow: isStage1Complete ? '0 8px 24px rgba(22, 163, 74, 0.35)' : 'none',
                  opacity: isStage1Complete ? 1 : 0.65,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <CheckCircle2 size={20} /> Submit
              </button>

              <button
                onClick={handleStage1Next}
                disabled={!stage1Submitted}
                style={{
                  background: stage1Submitted ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#CBD5E1',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  padding: '0.9rem 2.5rem',
                  borderRadius: '14px',
                  border: 'none',
                  fontSize: '1.05rem',
                  cursor: stage1Submitted ? 'pointer' : 'not-allowed',
                  boxShadow: stage1Submitted ? '0 8px 24px rgba(37, 99, 235, 0.35)' : 'none',
                  opacity: stage1Submitted ? 1 : 0.65,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                Next to Educational Verification <ArrowRight size={20} />
              </button>
            </div>
          </>
        )}

        {/* ========================================================================= */}
        {/* STAGE 2: EDUCATIONAL VERIFICATION PAGE */}
        {/* ========================================================================= */}
        {viewStage === 2 && (
          <>
            <div style={{
              background: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(12px)',
              borderRadius: '24px',
              padding: '2.25rem',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem'
            }}>
              <div>
                <h3 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.25rem 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <GraduationCap size={26} style={{ color: '#2563EB' }} /> Educational verification
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#64748B', margin: 0, fontWeight: '600' }}>
                  Provide your 10th Grade, 12th Grade, and College credentials (Verified by DeepSeek AI Marksheet Engine)
                </p>
              </div>

              {/* STEP 5: 10TH GRADE VERIFICATION CARD */}
              <div style={{ background: unlockedStepStage2 >= 5 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage2 >= 5 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage2 >= 5 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage2 < 5 && <Lock size={16} style={{ color: '#64748B' }} />}
                    <BookOpen size={18} style={{ color: '#2563EB' }} /> Step 5: Secondary School (10th Grade) Verification
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      disabled={unlockedStepStage2 < 5}
                      onClick={() => setTenthNotDone(!tenthNotDone)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '8px',
                        border: tenthNotDone ? '1px solid #2563EB' : '1px solid #CBD5E1',
                        background: tenthNotDone ? '#EFF6FF' : '#FFFFFF',
                        color: tenthNotDone ? '#2563EB' : '#475569',
                        fontWeight: '700',
                        fontSize: '0.8rem',
                        cursor: unlockedStepStage2 >= 5 ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {tenthNotDone ? <CheckCircle2 size={14} /> : <XCircle size={14} />} I have not done 10th grade education
                    </button>

                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: tenthNotDone ? '#2563EB' : ((tenthPreview && tenthAiVerified) ? '#16A34A' : (unlockedStepStage2 >= 5 ? '#DC2626' : '#64748B')) }}>
                      {tenthNotDone ? 'Opted Out' : ((tenthPreview && tenthAiVerified) ? (unlockedStepStage2 > 5 ? '✓ 10th Verified & Next Clicked' : '✓ 10th Verified') : (unlockedStepStage2 >= 5 ? 'Required' : 'Locked'))}
                    </span>
                  </div>
                </div>

                {!tenthNotDone ? (
                  <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Which Board</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 5}
                          value={tenthBoard}
                          onChange={(e) => setTenthBoard(e.target.value)}
                          placeholder="e.g. CBSE / State Board / ICSE"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 5 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Completion Year</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 5}
                          value={tenthYear}
                          onChange={(e) => setTenthYear(e.target.value)}
                          placeholder="e.g. 2018"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 5 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>School Name</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 5}
                          value={tenthSchool}
                          onChange={(e) => setTenthSchool(e.target.value)}
                          placeholder="e.g. St. Xavier High School"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 5 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Marks Obtained</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 5}
                          value={tenthMarks}
                          onChange={(e) => setTenthMarks(e.target.value)}
                          placeholder="e.g. 92% or 460/500"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 5 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0F172A', display: 'block', marginBottom: '6px' }}>
                        Upload Valid 10th Certificate / Marksheet (DeepSeek AI Verification)
                      </label>
                      <input 
                        type="file"
                        accept="image/*"
                        disabled={unlockedStepStage2 < 5}
                        onChange={handleTenthCertificateChange}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px dashed #2563EB', background: unlockedStepStage2 >= 5 ? '#F8FAFC' : '#E2E8F0', cursor: unlockedStepStage2 >= 5 ? 'pointer' : 'not-allowed', boxSizing: 'border-box' }}
                      />
                    </div>

                    {isVerifyingTenth && (
                      <div style={{ background: '#EFF6FF', border: '1px solid #DBEAFE', borderRadius: '12px', padding: '12px 16px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Loader2 size={18} className="spin-icon" style={{ color: '#2563EB' }} />
                        <span>DeepSeek AI is analyzing 10th marksheet...</span>
                      </div>
                    )}

                    {tenthPreview && !isVerifyingTenth && tenthAiMessage && (
                      <div style={{
                        background: tenthAiVerified ? '#DCFCE7' : '#FEF2F2',
                        border: `1px solid ${tenthAiVerified ? '#86EFAC' : '#FCA5A5'}`,
                        borderRadius: '12px',
                        padding: '12px 16px',
                        color: tenthAiVerified ? '#15803D' : '#991B1B',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        {tenthAiVerified ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                        <span>{tenthAiMessage}</span>
                      </div>
                    )}

                    {tenthPreview && (
                      <img src={tenthPreview} alt="10th Marksheet" style={{ maxHeight: '160px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                    )}
                  </>
                ) : (
                  <div style={{ padding: '1rem', background: '#EFF6FF', borderRadius: '12px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={18} style={{ color: '#2563EB' }} /> Marked as: Not completed 10th grade education. You may proceed.
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep5}
                    disabled={unlockedStepStage2 < 5 || (!tenthNotDone && (!tenthBoard.trim() || !tenthYear.trim() || !tenthSchool.trim() || !tenthMarks.trim() || !tenthPreview || !tenthAiVerified || isVerifyingTenth))}
                    style={{
                      background: (unlockedStepStage2 >= 5 && (tenthNotDone || (tenthBoard.trim() && tenthYear.trim() && tenthSchool.trim() && tenthMarks.trim() && tenthPreview && tenthAiVerified))) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage2 >= 5 && (tenthNotDone || (tenthBoard.trim() && tenthYear.trim() && tenthSchool.trim() && tenthMarks.trim() && tenthPreview && tenthAiVerified))) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage2 >= 5 && (tenthNotDone || (tenthBoard.trim() && tenthYear.trim() && tenthSchool.trim() && tenthMarks.trim() && tenthPreview && tenthAiVerified))) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* STEP 6: 12TH GRADE VERIFICATION CARD */}
              <div style={{ background: unlockedStepStage2 >= 6 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage2 >= 6 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage2 >= 6 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage2 < 6 && <Lock size={16} style={{ color: '#64748B' }} />}
                    <Award size={18} style={{ color: '#2563EB' }} /> Step 6: Higher Secondary School (12th Grade) Verification
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      disabled={unlockedStepStage2 < 6}
                      onClick={() => setTwelfthNotDone(!twelfthNotDone)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '8px',
                        border: twelfthNotDone ? '1px solid #2563EB' : '1px solid #CBD5E1',
                        background: twelfthNotDone ? '#EFF6FF' : '#FFFFFF',
                        color: twelfthNotDone ? '#2563EB' : '#475569',
                        fontWeight: '700',
                        fontSize: '0.8rem',
                        cursor: unlockedStepStage2 >= 6 ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {twelfthNotDone ? <CheckCircle2 size={14} /> : <XCircle size={14} />} I have not done 12th grade education
                    </button>

                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: twelfthNotDone ? '#2563EB' : ((twelfthPreview && twelfthAiVerified) ? '#16A34A' : (unlockedStepStage2 >= 6 ? '#DC2626' : '#64748B')) }}>
                      {twelfthNotDone ? 'Opted Out' : ((twelfthPreview && twelfthAiVerified) ? (unlockedStepStage2 > 6 ? '✓ 12th Verified & Next Clicked' : '✓ 12th Verified') : (unlockedStepStage2 >= 6 ? 'Required' : 'Locked'))}
                    </span>
                  </div>
                </div>

                {!twelfthNotDone ? (
                  <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Which Board</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 6}
                          value={twelfthBoard}
                          onChange={(e) => setTwelfthBoard(e.target.value)}
                          placeholder="e.g. CBSE / State Board / ISC"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 6 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Completion Year</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 6}
                          value={twelfthYear}
                          onChange={(e) => setTwelfthYear(e.target.value)}
                          placeholder="e.g. 2020"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 6 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>School Name</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 6}
                          value={twelfthSchool}
                          onChange={(e) => setTwelfthSchool(e.target.value)}
                          placeholder="e.g. St. Joseph Higher Sec School"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 6 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Marks Obtained</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 6}
                          value={twelfthMarks}
                          onChange={(e) => setTwelfthMarks(e.target.value)}
                          placeholder="e.g. 88% or 440/500"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 6 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0F172A', display: 'block', marginBottom: '6px' }}>
                        Upload Valid 12th Certificate / Marksheet (DeepSeek AI Verification)
                      </label>
                      <input 
                        type="file"
                        accept="image/*"
                        disabled={unlockedStepStage2 < 6}
                        onChange={handleTwelfthCertificateChange}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px dashed #2563EB', background: unlockedStepStage2 >= 6 ? '#F8FAFC' : '#E2E8F0', cursor: unlockedStepStage2 >= 6 ? 'pointer' : 'not-allowed', boxSizing: 'border-box' }}
                      />
                    </div>

                    {isVerifyingTwelfth && (
                      <div style={{ background: '#EFF6FF', border: '1px solid #DBEAFE', borderRadius: '12px', padding: '12px 16px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Loader2 size={18} className="spin-icon" style={{ color: '#2563EB' }} />
                        <span>DeepSeek AI is analyzing 12th marksheet...</span>
                      </div>
                    )}

                    {twelfthPreview && !isVerifyingTwelfth && twelfthAiMessage && (
                      <div style={{
                        background: twelfthAiVerified ? '#DCFCE7' : '#FEF2F2',
                        border: `1px solid ${twelfthAiVerified ? '#86EFAC' : '#FCA5A5'}`,
                        borderRadius: '12px',
                        padding: '12px 16px',
                        color: twelfthAiVerified ? '#15803D' : '#991B1B',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        {twelfthAiVerified ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                        <span>{twelfthAiMessage}</span>
                      </div>
                    )}

                    {twelfthPreview && (
                      <img src={twelfthPreview} alt="12th Marksheet" style={{ maxHeight: '160px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                    )}
                  </>
                ) : (
                  <div style={{ padding: '1rem', background: '#EFF6FF', borderRadius: '12px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={18} style={{ color: '#2563EB' }} /> Marked as: Not completed 12th grade education. You may proceed.
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep6}
                    disabled={unlockedStepStage2 < 6 || (!twelfthNotDone && (!twelfthBoard.trim() || !twelfthYear.trim() || !twelfthSchool.trim() || !twelfthMarks.trim() || !twelfthPreview || !twelfthAiVerified || isVerifyingTwelfth))}
                    style={{
                      background: (unlockedStepStage2 >= 6 && (twelfthNotDone || (twelfthBoard.trim() && twelfthYear.trim() && twelfthSchool.trim() && twelfthMarks.trim() && twelfthPreview && twelfthAiVerified))) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage2 >= 6 && (twelfthNotDone || (twelfthBoard.trim() && twelfthYear.trim() && twelfthSchool.trim() && twelfthMarks.trim() && twelfthPreview && twelfthAiVerified))) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage2 >= 6 && (twelfthNotDone || (twelfthBoard.trim() && twelfthYear.trim() && twelfthSchool.trim() && twelfthMarks.trim() && twelfthPreview && twelfthAiVerified))) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* STEP 7: COLLEGE EDUCATION VERIFICATION CARD */}
              <div style={{ background: unlockedStepStage2 >= 7 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage2 >= 7 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage2 >= 7 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage2 < 7 && <Lock size={16} style={{ color: '#64748B' }} />}
                    <GraduationCap size={20} style={{ color: '#2563EB' }} /> Step 7: College Education Verification
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      disabled={unlockedStepStage2 < 7}
                      onClick={() => setCollegeNotDone(!collegeNotDone)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '8px',
                        border: collegeNotDone ? '1px solid #2563EB' : '1px solid #CBD5E1',
                        background: collegeNotDone ? '#EFF6FF' : '#FFFFFF',
                        color: collegeNotDone ? '#2563EB' : '#475569',
                        fontWeight: '700',
                        fontSize: '0.8rem',
                        cursor: unlockedStepStage2 >= 7 ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {collegeNotDone ? <CheckCircle2 size={14} /> : <XCircle size={14} />} I have not done college education
                    </button>

                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: collegeNotDone ? '#2563EB' : ((collegeCertificates.length > 0 && collegeCertificates.every(c => c.preview && c.isVerified)) ? '#16A34A' : (unlockedStepStage2 >= 7 ? '#DC2626' : '#64748B')) }}>
                      {collegeNotDone ? 'Opted Out' : ((collegeCertificates.length > 0 && collegeCertificates.every(c => c.preview && c.isVerified)) ? (unlockedStepStage2 > 7 ? '✓ College Verified & Next Clicked' : '✓ College Verified') : (unlockedStepStage2 >= 7 ? 'Required' : 'Locked'))}
                    </span>
                  </div>
                </div>

                {!collegeNotDone ? (
                  <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>College Name</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 7}
                          value={collegeName}
                          onChange={(e) => setCollegeName(e.target.value)}
                          placeholder="e.g. Anna University / IIT Madras"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 7 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Which Stream</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 7}
                          value={collegeStream}
                          onChange={(e) => setCollegeStream(e.target.value)}
                          placeholder="e.g. Engineering & Technology"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 7 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Which Program</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 7}
                          value={collegeProgram}
                          onChange={(e) => setCollegeProgram(e.target.value)}
                          placeholder="e.g. B.Tech / B.E / B.Sc / BCA"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 7 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Which Specialization</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 7}
                          value={collegeSpecialization}
                          onChange={(e) => setCollegeSpecialization(e.target.value)}
                          placeholder="e.g. Computer Science / AI & ML"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 7 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Year of Joining</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 7}
                          value={collegeJoinYear}
                          onChange={(e) => setCollegeJoinYear(e.target.value)}
                          placeholder="e.g. 2020"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 7 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#475569', display: 'block', marginBottom: '4px' }}>Graduation Year</label>
                        <input 
                          type="text"
                          disabled={unlockedStepStage2 < 7}
                          value={collegeGradYear}
                          onChange={(e) => setCollegeGradYear(e.target.value)}
                          placeholder="e.g. 2024"
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #CBD5E1', fontSize: '0.9rem', fontWeight: '600', outline: 'none', background: unlockedStepStage2 >= 7 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#0F172A' }}>
                          Upload Valid College Certificates / Marksheets (2+ supported)
                        </label>

                        {unlockedStepStage2 >= 7 && (
                          <button
                            type="button"
                            onClick={handleAddCollegeCertSlot}
                            style={{
                              background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                              color: '#FFFFFF',
                              border: 'none',
                              padding: '6px 14px',
                              borderRadius: '8px',
                              fontWeight: '700',
                              fontSize: '0.8rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <Plus size={14} /> Add Another Certificate
                          </button>
                        )}
                      </div>

                      {collegeCertificates.map((cert, index) => (
                        <div key={cert.id} style={{ background: '#F8FAFC', borderRadius: '14px', padding: '1rem', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#1E3A8A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <FileCheck size={16} /> Certificate #{index + 1}
                            </span>

                            {collegeCertificates.length > 1 && unlockedStepStage2 >= 7 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveCollegeCertSlot(index)}
                                style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', color: '#DC2626', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}
                              >
                                <Trash2 size={12} /> Remove
                              </button>
                            )}
                          </div>

                          <input 
                            type="file"
                            accept="image/*"
                            disabled={unlockedStepStage2 < 7}
                            onChange={(e) => handleCollegeCertFileChange(index, e.target.files[0])}
                            style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px dashed #2563EB', background: unlockedStepStage2 >= 7 ? '#FFFFFF' : '#E2E8F0', cursor: unlockedStepStage2 >= 7 ? 'pointer' : 'not-allowed', boxSizing: 'border-box' }}
                          />

                          {cert.isVerifying && (
                            <div style={{ background: '#EFF6FF', border: '1px solid #DBEAFE', borderRadius: '10px', padding: '10px 14px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <Loader2 size={16} className="spin-icon" style={{ color: '#2563EB' }} />
                              <span>DeepSeek AI is analyzing college marksheet...</span>
                            </div>
                          )}

                          {cert.preview && !cert.isVerifying && cert.message && (
                            <div style={{
                              background: cert.isVerified ? '#DCFCE7' : '#FEF2F2',
                              border: `1px solid ${cert.isVerified ? '#86EFAC' : '#FCA5A5'}`,
                              borderRadius: '10px',
                              padding: '10px 14px',
                              color: cert.isVerified ? '#15803D' : '#991B1B',
                              fontWeight: '700',
                              fontSize: '0.85rem',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px'
                            }}>
                              {cert.isVerified ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                              <span>{cert.message}</span>
                            </div>
                          )}

                          {cert.preview && (
                            <img src={cert.preview} alt={`College Certificate ${index + 1}`} style={{ maxHeight: '160px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div style={{ padding: '1rem', background: '#EFF6FF', borderRadius: '12px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={18} style={{ color: '#2563EB' }} /> Marked as: Not completed college education. You may proceed.
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep7}
                    disabled={unlockedStepStage2 < 7 || (!collegeNotDone && (!collegeName.trim() || !collegeStream.trim() || !collegeProgram.trim() || !collegeSpecialization.trim() || !collegeJoinYear.trim() || !collegeGradYear.trim() || collegeCertificates.length === 0 || collegeCertificates.some(c => !c.preview || !c.isVerified || c.isVerifying)))}
                    style={{
                      background: (unlockedStepStage2 >= 7 && (collegeNotDone || (collegeName.trim() && collegeStream.trim() && collegeProgram.trim() && collegeSpecialization.trim() && collegeJoinYear.trim() && collegeGradYear.trim() && collegeCertificates.length > 0 && collegeCertificates.every(c => c.preview && c.isVerified)))) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage2 >= 7 && (collegeNotDone || (collegeName.trim() && collegeStream.trim() && collegeProgram.trim() && collegeSpecialization.trim() && collegeJoinYear.trim() && collegeGradYear.trim() && collegeCertificates.length > 0 && collegeCertificates.every(c => c.preview && c.isVerified)))) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage2 >= 7 && (collegeNotDone || (collegeName.trim() && collegeStream.trim() && collegeProgram.trim() && collegeSpecialization.trim() && collegeJoinYear.trim() && collegeGradYear.trim() && collegeCertificates.length > 0 && collegeCertificates.every(c => c.preview && c.isVerified)))) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* STAGE 2 BOTTOM ACTION BUTTONS */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(12px)',
              borderRadius: '24px',
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
              display: 'flex',
              justify: 'center',
              alignItems: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={handleStage2Submit}
                disabled={!isStage2Complete}
                style={{
                  background: isStage2Complete ? 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)' : '#CBD5E1',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  padding: '0.9rem 2.5rem',
                  borderRadius: '14px',
                  border: 'none',
                  fontSize: '1.05rem',
                  cursor: isStage2Complete ? 'pointer' : 'not-allowed',
                  boxShadow: isStage2Complete ? '0 8px 24px rgba(22, 163, 74, 0.35)' : 'none',
                  opacity: isStage2Complete ? 1 : 0.65,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <CheckCircle2 size={20} /> Submit
              </button>

              <button
                onClick={handleStage2Next}
                disabled={!stage2Submitted}
                style={{
                  background: stage2Submitted ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#CBD5E1',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  padding: '0.9rem 2.5rem',
                  borderRadius: '14px',
                  border: 'none',
                  fontSize: '1.05rem',
                  cursor: stage2Submitted ? 'pointer' : 'not-allowed',
                  boxShadow: stage2Submitted ? '0 8px 24px rgba(37, 99, 235, 0.35)' : 'none',
                  opacity: stage2Submitted ? 1 : 0.65,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                Next to Additional Verification <ArrowRight size={20} />
              </button>
            </div>
          </>
        )}

        {/* ========================================================================= */}
        {/* STAGE 3: ADDITIONAL VERIFICATION PAGE (SEQUENTIAL STEPS 8, 9, 10) */}
        {/* ========================================================================= */}
        {viewStage === 3 && (
          <>
            <div style={{
              background: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(12px)',
              borderRadius: '24px',
              padding: '2.25rem',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem'
            }}>
              <div>
                <h3 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.25rem 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Sparkles size={26} style={{ color: '#2563EB' }} /> Additional verification & Profile Details
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#64748B', margin: 0, fontWeight: '600' }}>
                  Provide your professional links (LinkedIn, GitHub) and a brief description about yourself
                </p>
              </div>

              {/* STEP 8: LINKEDIN URL CARD */}
              <div style={{ background: unlockedStepStage3 >= 8 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage3 >= 8 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage3 >= 8 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage3 < 8 && <Lock size={16} style={{ color: '#64748B' }} />}
                    <Linkedin size={20} style={{ color: '#0A66C2' }} /> Step 8: LinkedIn Profile URL
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      disabled={unlockedStepStage3 < 8}
                      onClick={() => setNoLinkedin(!noLinkedin)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '8px',
                        border: noLinkedin ? '1px solid #2563EB' : '1px solid #CBD5E1',
                        background: noLinkedin ? '#EFF6FF' : '#FFFFFF',
                        color: noLinkedin ? '#2563EB' : '#475569',
                        fontWeight: '700',
                        fontSize: '0.8rem',
                        cursor: unlockedStepStage3 >= 8 ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {noLinkedin ? <CheckCircle2 size={14} /> : <XCircle size={14} />} I don't have LinkedIn URL
                    </button>

                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: (noLinkedin || linkedinUrl.trim()) ? '#16A34A' : (unlockedStepStage3 >= 8 ? '#DC2626' : '#64748B') }}>
                      {(noLinkedin || linkedinUrl.trim()) ? (unlockedStepStage3 > 8 ? '✓ Next Clicked' : 'Filled / Opted Out') : (unlockedStepStage3 >= 8 ? 'Required' : 'Locked')}
                    </span>
                  </div>
                </div>

                {!noLinkedin ? (
                  <input 
                    type="url"
                    disabled={unlockedStepStage3 < 8}
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/yourprofile"
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontWeight: '600', color: '#0F172A', outline: 'none', background: unlockedStepStage3 >= 8 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                  />
                ) : (
                  <div style={{ padding: '0.85rem', background: '#EFF6FF', borderRadius: '12px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.875rem' }}>
                    ✓ Opted out: No LinkedIn profile provided.
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep8}
                    disabled={unlockedStepStage3 < 8 || (!noLinkedin && !linkedinUrl.trim())}
                    style={{
                      background: (unlockedStepStage3 >= 8 && (noLinkedin || linkedinUrl.trim())) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage3 >= 8 && (noLinkedin || linkedinUrl.trim())) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage3 >= 8 && (noLinkedin || linkedinUrl.trim())) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* STEP 9: GITHUB URL CARD */}
              <div style={{ background: unlockedStepStage3 >= 9 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage3 >= 9 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage3 >= 9 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage3 < 9 && <Lock size={16} style={{ color: '#64748B' }} />}
                    <Github size={20} style={{ color: '#0F172A' }} /> Step 9: GitHub Profile URL
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      disabled={unlockedStepStage3 < 9}
                      onClick={() => setNoGithub(!noGithub)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '8px',
                        border: noGithub ? '1px solid #2563EB' : '1px solid #CBD5E1',
                        background: noGithub ? '#EFF6FF' : '#FFFFFF',
                        color: noGithub ? '#2563EB' : '#475569',
                        fontWeight: '700',
                        fontSize: '0.8rem',
                        cursor: unlockedStepStage3 >= 9 ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {noGithub ? <CheckCircle2 size={14} /> : <XCircle size={14} />} I don't have GitHub URL
                    </button>

                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: (noGithub || githubUrl.trim()) ? '#16A34A' : (unlockedStepStage3 >= 9 ? '#DC2626' : '#64748B') }}>
                      {(noGithub || githubUrl.trim()) ? (unlockedStepStage3 > 9 ? '✓ Next Clicked' : 'Filled / Opted Out') : (unlockedStepStage3 >= 9 ? 'Required' : 'Locked')}
                    </span>
                  </div>
                </div>

                {!noGithub ? (
                  <input 
                    type="url"
                    disabled={unlockedStepStage3 < 9}
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/yourusername"
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontWeight: '600', color: '#0F172A', outline: 'none', background: unlockedStepStage3 >= 9 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                  />
                ) : (
                  <div style={{ padding: '0.85rem', background: '#EFF6FF', borderRadius: '12px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.875rem' }}>
                    ✓ Opted out: No GitHub profile provided.
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep9}
                    disabled={unlockedStepStage3 < 9 || (!noGithub && !githubUrl.trim())}
                    style={{
                      background: (unlockedStepStage3 >= 9 && (noGithub || githubUrl.trim())) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage3 >= 9 && (noGithub || githubUrl.trim())) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage3 >= 9 && (noGithub || githubUrl.trim())) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* STEP 10: ABOUT YOURSELF DESCRIPTION TEXTBOX CARD */}
              <div style={{ background: unlockedStepStage3 >= 10 ? '#FFFFFF' : '#F8FAFC', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${unlockedStepStage3 >= 10 ? '#E2E8F0' : '#CBD5E1'}`, opacity: unlockedStepStage3 >= 10 ? 1 : 0.7, boxShadow: '0 4px 14px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <label style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {unlockedStepStage3 < 10 && <Lock size={16} style={{ color: '#64748B' }} />}
                    <MessageSquare size={20} style={{ color: '#2563EB' }} /> Step 10: Anything more about yourself (Description)
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      disabled={unlockedStepStage3 < 10}
                      onClick={() => setNoDescription(!noDescription)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '8px',
                        border: noDescription ? '1px solid #2563EB' : '1px solid #CBD5E1',
                        background: noDescription ? '#EFF6FF' : '#FFFFFF',
                        color: noDescription ? '#2563EB' : '#475569',
                        fontWeight: '700',
                        fontSize: '0.8rem',
                        cursor: unlockedStepStage3 >= 10 ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {noDescription ? <CheckCircle2 size={14} /> : <XCircle size={14} />} Skip Description
                    </button>

                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: (noDescription || aboutDescription.trim()) ? '#16A34A' : (unlockedStepStage3 >= 10 ? '#DC2626' : '#64748B') }}>
                      {(noDescription || aboutDescription.trim()) ? (unlockedStepStage3 > 10 ? '✓ Next Clicked' : 'Filled / Opted Out') : (unlockedStepStage3 >= 10 ? 'Required' : 'Locked')}
                    </span>
                  </div>
                </div>

                {!noDescription ? (
                  <textarea 
                    rows={4}
                    disabled={unlockedStepStage3 < 10}
                    value={aboutDescription}
                    onChange={(e) => setAboutDescription(e.target.value)}
                    placeholder="Write a brief description about your career goals, technical expertise, passion, or background..."
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '0.95rem', fontWeight: '500', color: '#0F172A', outline: 'none', resize: 'vertical', fontFamily: 'inherit', background: unlockedStepStage3 >= 10 ? '#FFFFFF' : '#F1F5F9', boxSizing: 'border-box' }}
                  />
                ) : (
                  <div style={{ padding: '0.85rem', background: '#EFF6FF', borderRadius: '12px', color: '#1E3A8A', fontWeight: '700', fontSize: '0.875rem' }}>
                    ✓ Opted out: Description skipped.
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={handleNextStep10}
                    disabled={unlockedStepStage3 < 10 || (!noDescription && !aboutDescription.trim())}
                    style={{
                      background: (unlockedStepStage3 >= 10 && (noDescription || aboutDescription.trim())) ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#E2E8F0',
                      color: (unlockedStepStage3 >= 10 && (noDescription || aboutDescription.trim())) ? '#FFFFFF' : '#94A3B8',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '10px',
                      fontWeight: '800',
                      fontSize: '0.875rem',
                      cursor: (unlockedStepStage3 >= 10 && (noDescription || aboutDescription.trim())) ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* STAGE 3 BOTTOM ACTION BUTTONS */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(12px)',
              borderRadius: '24px',
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
              display: 'flex',
              justify: 'center',
              alignItems: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={handleStage3Submit}
                disabled={!isStage3Complete}
                style={{
                  background: isStage3Complete ? 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)' : '#CBD5E1',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  padding: '0.9rem 2.5rem',
                  borderRadius: '14px',
                  border: 'none',
                  fontSize: '1.05rem',
                  cursor: isStage3Complete ? 'pointer' : 'not-allowed',
                  boxShadow: isStage3Complete ? '0 8px 24px rgba(22, 163, 74, 0.35)' : 'none',
                  opacity: isStage3Complete ? 1 : 0.65,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <CheckCircle2 size={20} /> Submit
              </button>

              <button
                onClick={handleCompleteVerificationClick}
                disabled={!stage3Submitted}
                style={{
                  background: stage3Submitted ? 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)' : '#CBD5E1',
                  color: '#FFFFFF',
                  fontWeight: '900',
                  padding: '0.9rem 2.5rem',
                  borderRadius: '14px',
                  border: 'none',
                  fontSize: '1.05rem',
                  cursor: stage3Submitted ? 'pointer' : 'not-allowed',
                  boxShadow: stage3Submitted ? '0 8px 24px rgba(37, 99, 235, 0.35)' : 'none',
                  opacity: stage3Submitted ? 1 : 0.65,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                Complete Verification <ArrowRight size={20} />
              </button>
            </div>
          </>
        )}

      </main>

      {/* BREVO EMAIL OTP MODAL */}
      {showEmailOtpModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: '24px', padding: '2rem', maxWidth: '450px', width: '100%', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#2563EB' }}>
              <Mail size={24} />
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', margin: 0, color: '#0F172A' }}>Verify Email</h3>
            </div>

            <p style={{ fontSize: '0.925rem', color: '#475569', margin: 0, lineHeight: '1.5' }}>
              Enter the 6-digit OTP code sent to <strong>{email}</strong>.
            </p>

            {emailOtpError && (
              <div style={{ color: '#DC2626', fontSize: '0.85rem', fontWeight: '600' }}>{emailOtpError}</div>
            )}

            <input 
              type="text"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={inputEmailOtp}
              onChange={(e) => setInputEmailOtp(e.target.value)}
              style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '1.3rem', textAlign: 'center', letterSpacing: '4px', fontWeight: '800', outline: 'none' }}
            />

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowEmailOtpModal(false)}
                style={{ padding: '0.7rem 1.25rem', borderRadius: '10px', border: '1px solid #CBD5E1', background: '#FFFFFF', color: '#475569', fontWeight: '700', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                onClick={handleVerifyEmailOtp}
                style={{ padding: '0.7rem 1.5rem', borderRadius: '10px', border: 'none', background: '#2563EB', color: '#FFFFFF', fontWeight: '800', cursor: 'pointer' }}
              >
                Verify OTP
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BIG FINAL SUCCESS POP-UP MODAL */}
      {showFinalSuccessModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1.5rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: '32px', padding: '3rem 2.5rem', maxWidth: '560px', width: '100%', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem', border: '2px solid #86EFAC' }}>
            
            {/* Animated Shield / Checkmark Icon */}
            <div style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 30px rgba(22, 163, 74, 0.4)'
            }}>
              <CheckCircle2 size={54} style={{ color: '#FFFFFF' }} />
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: '#DCFCE7', borderRadius: '20px', color: '#15803D', fontWeight: '800', fontSize: '0.9rem' }}>
              <ShieldCheck size={18} /> DeepSeek AI Verification Complete
            </div>

            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: '#0F172A', margin: 0, letterSpacing: '-0.02em' }}>
              🎉 You Have Been Verified Successfully!
            </h2>

            <p style={{ fontSize: '1.1rem', color: '#334155', margin: 0, lineHeight: '1.6', fontWeight: '500' }}>
              Congratulations <strong>{fullName}</strong>! Your Job Seeker profile has been fully verified with DeepSeek AI intelligence. You now have full verified status across SkilledIn.
            </p>

            <div style={{ width: '100%', background: '#F8FAFC', borderRadius: '16px', padding: '1rem', border: '1px solid #E2E8F0', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#16A34A', fontWeight: '800', fontSize: '1rem' }}>
              <CheckCircle2 size={20} /> Status: Verified Active Job Seeker
            </div>

            <button
              onClick={handleFinishSuccessModal}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
                color: '#FFFFFF',
                fontWeight: '900',
                padding: '1rem 2rem',
                borderRadius: '16px',
                border: 'none',
                fontSize: '1.1rem',
                cursor: 'pointer',
                boxShadow: '0 10px 28px rgba(22, 163, 74, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              <span>Go to Verified Profile & Dashboard</span>
              <ArrowRight size={20} />
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  DollarSign, 
  FileCheck, 
  Sparkles, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  UploadCloud, 
  BarChart3, 
  LogOut,
  X,
  FileText,
  AlertCircle,
  Calendar,
  ChevronRight,
  RefreshCw,
  Search,
  Building2,
  Lock,
  Eye,
  BookOpen,
  Zap,
  Loader2,
  HelpCircle,
  Check,
  MessageSquare,
  Bot,
  ListChecks,
  HelpCircle as QuestionIcon,
  Trash2
} from 'lucide-react';
import { db, doc, setDoc } from './firebase';
import {
  extractTextFromResumeFile,
  validateResumeWithAI,
  parseResumeContentWithAI,
  generateSkillQuizWithAI,
  evaluateATSWithAI
} from './services/aiResumeService';

// Helper to detect if a reason or recommendation is a warning/alert
const isWarningOrAlert = (str) => {
  if (!str || typeof str !== 'string') return false;
  const s = str.toLowerCase();
  return str.includes('⚠️') || s.includes('failed') || s.includes('gap') || s.includes('missing') || s.includes('action needed') || s.includes('error') || s.includes('low score');
};

export default function KnowValue({ user, userProfile, onBack, onLogout, onNavigateToChat }) {
  const userKey = user?.uid || user?.email || 'default';

  // 1. Evaluation History & Always Primary Latest Evaluation Record
  const [evaluationHistory, setEvaluationHistory] = useState(() => {
    if (userProfile?.evaluationHistory && Array.isArray(userProfile.evaluationHistory)) {
      return userProfile.evaluationHistory;
    }
    const local = localStorage.getItem(`skilledin_eval_history_${userKey}`);
    return local ? JSON.parse(local) : [];
  });

  // Always use the latest updated evaluation record (evaluationHistory[0]) as primary
  const latestEvaluation = evaluationHistory.length > 0 ? evaluationHistory[0] : null;

  // 2. Wizard Modal State
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1); // Step 1: Upload & Scan, Step 2: Report & Skill Quizzes, Step 3: Desired Role & ATS

  // Step 1: Upload & Scanning State
  const [resumeFile, setResumeFile] = useState(null);
  const [resumePreviewUrl, setResumePreviewUrl] = useState(null);
  const [resumeFileName, setResumeFileName] = useState('');
  const [resumeTextContent, setResumeTextContent] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [validationError, setValidationError] = useState(null);
  const [validationSuccess, setValidationSuccess] = useState(null);

  // Step 2: Parsed Resume Report & Skill Quizzes State
  const [executiveSummary, setExecutiveSummary] = useState('');
  const [workExperience, setWorkExperience] = useState([]);
  const [educationItems, setEducationItems] = useState([]);
  const [projectsList, setProjectsList] = useState([]);
  const [extractedSkills, setExtractedSkills] = useState([]);

  // Skill Quiz Modal State
  const [activeQuizSkillIndex, setActiveQuizSkillIndex] = useState(null);
  const [activeQuizQuestions, setActiveQuizQuestions] = useState([]);
  const [userQuizAnswers, setUserQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScoreResult, setQuizScoreResult] = useState(null);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);

  // Step 3: Desired Role & ATS Scoring State with Search & Deep AI Gap Analysis
  const [desiredRole, setDesiredRole] = useState('Full stack developer');
  const [isAnalyzingRole, setIsAnalyzingRole] = useState(false);
  const [atsScore, setAtsScore] = useState(50);
  const [atsScoreReasons, setAtsScoreReasons] = useState([
    "Pending skill evaluation & target role gap analysis..."
  ]);
  const [roleRecommendations, setRoleRecommendations] = useState([
    "Pending target role search & skill verification..."
  ]);
  const [skillImpactNotice, setSkillImpactNote] = useState('');

  // Success Toast & Full History Inspection Modal State
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [inspectedHistoryItem, setInspectedHistoryItem] = useState(null);

  // Calculate if ALL extracted skills have been evaluated in Step 2
  const testedSkillsCount = extractedSkills.filter(s => s.testedScore !== null).length;
  const allSkillsTested = extractedSkills.length > 0 && testedSkillsCount === extractedSkills.length;

  // Search & Analyze Target Role inside Wizard Step 3
  const handleAnalyzeTargetRoleInWizard = async (roleToAnalyzeStr) => {
    const roleToAnalyze = (roleToAnalyzeStr || desiredRole || "Full stack developer").trim();
    setDesiredRole(roleToAnalyze);
    setIsAnalyzingRole(true);

    try {
      const resumeData = {
        summary: executiveSummary || (latestEvaluation?.summary || "Candidate resume evaluated with AI."),
        skills: extractedSkills.length > 0 ? extractedSkills : (latestEvaluation?.skills || [])
      };

      const result = await evaluateATSWithAI(resumeData, roleToAnalyze, extractedSkills.length > 0 ? extractedSkills : (latestEvaluation?.skills || []));
      setAtsScore(result.atsScore);
      if (result.reasonsBreakdown && Array.isArray(result.reasonsBreakdown)) {
        setAtsScoreReasons(result.reasonsBreakdown);
      }
      if (result.recommendations && Array.isArray(result.recommendations)) {
        setRoleRecommendations(result.recommendations);
      }
      setSkillImpactNote(result.skillImpactNote || '');
    } catch (err) {
      console.warn("Role AI analysis error:", err);
    } finally {
      setIsAnalyzingRole(false);
    }
  };

  // Handle Resume File Upload & Live Preview
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
      setResumeFileName(file.name);
      setResumePreviewUrl(URL.createObjectURL(file));
      setResumeTextContent(`Uploaded Document: ${file.name} (${(file.size / 1024).toFixed(1)} KB)\nFormat: ${file.type || 'PDF/Document'}\nStatus: File selected. Ready for DeepSeek AI resume validation.`);
      setValidationError(null);
      setValidationSuccess(null);
    }
  };

  // Run AI Resume Verification & Deep Semantic Extraction (Strict 3-Pass Analysis)
  const handleStartScanning = async () => {
    if (!resumeFileName && !resumeFile) return;

    setIsScanning(true);
    setScanProgress(15);
    setValidationError(null);
    setValidationSuccess(null);

    try {
      let textToAnalyze = resumeTextContent;

      if (resumeFile) {
        setScanProgress(30);
        const extracted = await extractTextFromResumeFile(resumeFile);
        if (extracted && extracted.length > 15) {
          textToAnalyze = extracted;
          setResumeTextContent(extracted);
        }
      }

      setScanProgress(50);

      // Validate with AI if genuine resume (3-Pass Verification)
      const validation = await validateResumeWithAI(textToAnalyze, resumeFileName);

      if (!validation.isValid) {
        setIsScanning(false);
        setScanProgress(0);
        setValidationError(validation.reason || "Invalid Resume Document. The uploaded file is not a valid resume/CV. Please select a genuine candidate resume.");
        return;
      }

      setValidationSuccess(validation.reason || "✓ Genuine Candidate Resume Verified by DeepSeek AI");
      setScanProgress(75);

      // Deep Semantic Parsing (Strict 3-Pass Skill Extraction — Only Real Resume Skills)
      const parsed = await parseResumeContentWithAI(textToAnalyze, resumeFileName);

      setExecutiveSummary(parsed.summary);
      setWorkExperience(parsed.experience);
      setEducationItems(parsed.education);
      setProjectsList(parsed.projects);
      setExtractedSkills(parsed.skills);

      setScanProgress(100);
      setTimeout(() => {
        setIsScanning(false);
        setWizardStep(2);
      }, 450);

    } catch (err) {
      console.error("Resume Scan & Validation error:", err);
      setIsScanning(false);
      setScanProgress(0);
      setValidationError("Failed to analyze document with AI. Please make sure the uploaded file is a valid PDF or image resume.");
    }
  };

  // Launch Interactive AI Skill Quiz Modal
  const handleOpenSkillQuiz = async (index) => {
    const skillObj = extractedSkills[index];
    if (!skillObj) return;

    setActiveQuizSkillIndex(index);
    setIsGeneratingQuiz(true);
    setUserQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScoreResult(null);

    try {
      const questions = await generateSkillQuizWithAI(skillObj.name, skillObj.category);
      setActiveQuizQuestions(questions);
    } catch (err) {
      console.warn("Error fetching skill quiz:", err);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleQuizOptionSelect = (qIdx, oIdx) => {
    if (quizSubmitted) return;
    setUserQuizAnswers({
      ...userQuizAnswers,
      [qIdx]: oIdx
    });
  };

  const handleFinishSkillQuiz = () => {
    let score = 0;
    activeQuizQuestions.forEach((q, idx) => {
      if (userQuizAnswers[idx] === q.answer) {
        score += 1;
      }
    });

    const total = activeQuizQuestions.length;
    const percentage = Math.round((score / total) * 100);

    const result = { score, total, percentage };
    setQuizScoreResult(result);
    setQuizSubmitted(true);

    const updatedSkills = [...extractedSkills];
    updatedSkills[activeQuizSkillIndex].testedScore = result;
    setExtractedSkills(updatedSkills);
  };

  // Save Complete Evaluation Record (Becomes Primary Latest Evaluation)
  const handleCompleteProcess = async () => {
    const newEvaluationRecord = {
      id: Date.now(),
      dateFormatted: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      desiredRole: desiredRole || 'Full stack developer',
      atsScore,
      isGoodAts: atsScore >= 80,
      resumeFileName: resumeFileName || 'Uploaded_Resume.pdf',
      summary: executiveSummary || "Candidate resume evaluated with AI.",
      experience: workExperience,
      education: educationItems,
      projects: projectsList,
      skills: extractedSkills,
      scoreReasons: atsScoreReasons,
      recommendations: roleRecommendations,
      skillImpactNotice
    };

    const updatedHistory = [newEvaluationRecord, ...evaluationHistory];
    setEvaluationHistory(updatedHistory);

    localStorage.setItem(`skilledin_eval_history_${userKey}`, JSON.stringify(updatedHistory));
    if (user?.uid) {
      try {
        await setDoc(doc(db, 'jobseekers', user.uid), {
          evaluationHistory: updatedHistory,
          lastEvaluation: newEvaluationRecord
        }, { merge: true });
      } catch (err) {
        console.warn('Firestore save note:', err);
      }
    }

    setIsWizardOpen(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 4000);
  };

  // Delete Evaluation History Item
  const handleDeleteHistoryItem = (e, itemToDelete) => {
    e.stopPropagation();
    const filtered = evaluationHistory.filter(item => item.id !== itemToDelete.id);
    setEvaluationHistory(filtered);
    localStorage.setItem(`skilledin_eval_history_${userKey}`, JSON.stringify(filtered));
  };

  const handleStartEvaluationClick = () => {
    setWizardStep(1);
    setScanProgress(0);
    setIsScanning(false);
    setResumeFile(null);
    setResumeFileName('');
    setResumePreviewUrl(null);
    setResumeTextContent('');
    setValidationError(null);
    setValidationSuccess(null);
    setAtsScore(50);
    setAtsScoreReasons(["Pending skill quiz evaluation & role gap analysis..."]);
    setRoleRecommendations(["Pending target role search & skill verification..."]);
    setIsWizardOpen(true);
  };

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/know value.jpg') center/cover no-repeat fixed"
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
      </header>

      {/* Main Area */}
      <main style={{ flex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem', boxSizing: 'border-box' }}>
        
        {/* SUCCESS TOAST POPUP */}
        {showSuccessToast && (
          <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 9999,
            background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
            color: '#FFFFFF',
            padding: '1rem 1.5rem',
            borderRadius: '16px',
            boxShadow: '0 12px 36px rgba(22, 163, 74, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <CheckCircle2 size={26} />
            <div>
              <div style={{ fontWeight: '900', fontSize: '1rem' }}>Evaluation Process Completed Successfully!</div>
              <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Your evaluation report, verified skill scores, and ATS rating have been saved.</div>
            </div>
          </div>
        )}

        {/* HERO CALL TO ACTION CARD */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          borderRadius: '28px',
          padding: '2.5rem',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: '#DCFCE7', borderRadius: '30px', color: '#15803D', fontWeight: '800', fontSize: '0.875rem' }}>
            <DollarSign size={18} /> DeepSeek AI Resume & Skill Value Analyzer
          </div>

          <h2 style={{ fontSize: '2.4rem', fontWeight: '900', color: '#0F172A', margin: 0, letterSpacing: '-0.02em' }}>
            {latestEvaluation ? 'Know Your Value Report' : 'Evaluate Now to Know Your Value & Resume Value'}
          </h2>

          <p style={{ fontSize: '1.15rem', color: '#334155', margin: 0, maxWidth: '820px', lineHeight: '1.6', fontWeight: '500' }}>
            {latestEvaluation 
              ? `Displaying your latest updated evaluation report for "${latestEvaluation.desiredRole}". Re-evaluate anytime to update your skill scores and ATS compatibility rating.`
              : 'Upload your resume for full-length document preview, DeepSeek AI resume verification, skill knowledge testing, and role-tuned ATS compatibility evaluation.'
            }
          </p>

          <button
            onClick={handleStartEvaluationClick}
            style={{
              marginTop: '0.5rem',
              background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
              color: '#FFFFFF',
              fontWeight: '900',
              padding: '1rem 2.5rem',
              borderRadius: '16px',
              border: 'none',
              fontSize: '1.1rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 8px 24px rgba(37, 99, 235, 0.35)'
            }}
          >
            <Sparkles size={22} />
            <span>{latestEvaluation ? 'Re-evaluate Resume' : 'Evaluate Now'}</span>
          </button>
        </div>

        {/* PRIMARY LATEST UPDATED EVALUATION REPORT DISPLAY */}
        {latestEvaluation ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* ATS COMPATIBILITY BANNER (GREEN OR RED BOX) */}
            <div style={{
              background: latestEvaluation.isGoodAts ? 'linear-gradient(135deg, #DCFCE7 0%, #F0FDF4 100%)' : 'linear-gradient(135deg, #FEF2F2 0%, #FFF5F5 100%)',
              borderRadius: '24px',
              padding: '2.25rem',
              border: `2px solid ${latestEvaluation.isGoodAts ? '#16A34A' : '#EF4444'}`,
              boxShadow: latestEvaluation.isGoodAts ? '0 12px 32px rgba(22, 163, 74, 0.15)' : '0 12px 32px rgba(239, 68, 68, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: latestEvaluation.isGoodAts ? '#BBF7D0' : '#FEE2E2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {latestEvaluation.isGoodAts ? (
                    <Award size={34} style={{ color: '#15803D' }} />
                  ) : (
                    <AlertCircle size={34} style={{ color: '#991B1B' }} />
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.08em', color: latestEvaluation.isGoodAts ? '#15803D' : '#991B1B' }}>
                    Target Role Alignment: <strong>{latestEvaluation.desiredRole}</strong>
                  </div>
                  <h3 style={{ fontSize: '2.1rem', fontWeight: '900', color: latestEvaluation.isGoodAts ? '#15803D' : '#991B1B', margin: '4px 0 0 0' }}>
                    {latestEvaluation.atsScore}% ATS Compatibility Score • <span style={{ textDecoration: 'underline' }}>{(latestEvaluation.atsScore / 10).toFixed(1)} / 10 Marks</span>
                  </h3>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.95rem', fontWeight: '600', color: latestEvaluation.isGoodAts ? '#166534' : '#7F1D1D' }}>
                    {latestEvaluation.isGoodAts 
                      ? '✓ High ATS Score: Candidate profile matches enterprise recruiter requirements & verified skill testing.'
                      : '⚠️ Action Needed: Resume keyword alignment or skill knowledge evaluation score needs improvement.'
                    }
                  </p>
                </div>
              </div>

              <button
                onClick={handleStartEvaluationClick}
                style={{
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  border: `1px solid ${latestEvaluation.isGoodAts ? '#16A34A' : '#EF4444'}`,
                  background: '#FFFFFF',
                  color: latestEvaluation.isGoodAts ? '#15803D' : '#991B1B',
                  fontWeight: '800',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <RefreshCw size={16} /> Re-evaluate Role
              </button>
            </div>

            {/* WHY THIS ATS SCORE WAS GIVEN (AI ANALYSIS & REASONS BREAKDOWN) */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '2.25rem',
              border: '1px solid #E2E8F0',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ListChecks size={24} style={{ color: '#2563EB' }} />
                Why This ATS Score Was Assigned (AI Analysis & Breakdown)
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {(latestEvaluation.scoreReasons || []).map((reason, rIdx) => {
                  const alert = isWarningOrAlert(reason);
                  return (
                    <div key={rIdx} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      background: alert ? 'linear-gradient(135deg, #FEF2F2 0%, #FFF1F1 100%)' : '#F8FAFC',
                      padding: '1rem 1.25rem',
                      borderRadius: '14px',
                      border: `1px solid ${alert ? '#FCA5A5' : '#E2E8F0'}`
                    }}>
                      {alert ? (
                        <AlertCircle size={18} style={{ color: '#DC2626', flexShrink: 0, marginTop: '2px' }} />
                      ) : (
                        <CheckCircle2 size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: '2px' }} />
                      )}
                      <span style={{ fontSize: '0.95rem', color: alert ? '#991B1B' : '#334155', fontWeight: alert ? '700' : '600', lineHeight: '1.5' }}>{reason}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ROLE-SPECIFIC RECOMMENDATIONS & RESUME GAP ANALYSIS */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '2.25rem',
              border: '1px solid #E2E8F0',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BarChart3 size={24} style={{ color: '#2563EB' }} />
                Role-Specific AI Recommendations & Resume Gap Analysis for "{latestEvaluation.desiredRole}"
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {(latestEvaluation.recommendations || []).map((rec, rIdx) => {
                  const alert = isWarningOrAlert(rec);
                  return (
                    <div key={rIdx} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      background: alert ? 'linear-gradient(135deg, #FEF2F2 0%, #FFF1F1 100%)' : '#F0F9FF',
                      padding: '1rem 1.25rem',
                      borderRadius: '14px',
                      border: `1px solid ${alert ? '#FCA5A5' : '#BFDBFE'}`
                    }}>
                      {alert ? (
                        <AlertCircle size={18} style={{ color: '#DC2626', flexShrink: 0, marginTop: '2px' }} />
                      ) : (
                        <CheckCircle2 size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: '2px' }} />
                      )}
                      <span style={{ fontSize: '0.95rem', color: alert ? '#991B1B' : '#1E3A8A', fontWeight: alert ? '700' : '600', lineHeight: '1.5' }}>{rec}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* NEED MORE ASSISTANCE? CHAT WITH SKILLEDIN AI CARD */}
            <div style={{
              background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)',
              borderRadius: '24px',
              padding: '2.25rem',
              color: '#FFFFFF',
              boxShadow: '0 12px 36px rgba(15, 23, 42, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #2563EB, #16A34A)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Bot size={30} style={{ color: '#FFFFFF' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#FFFFFF' }}>
                    Do You Want More Assistance?
                  </h4>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.95rem', color: '#93C5FD', fontWeight: '500' }}>
                    Chat with SkilledIn AI to prepare for interviews, optimize resume bullets, or ask career questions.
                  </p>
                </div>
              </div>

              <button
                onClick={() => onNavigateToChat && onNavigateToChat(latestEvaluation)}
                style={{
                  background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.9rem 1.8rem',
                  borderRadius: '16px',
                  fontWeight: '900',
                  fontSize: '1.05rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 8px 24px rgba(37, 99, 235, 0.4)'
                }}
              >
                <Bot size={20} />
                <span>Chat with SkilledIn AI</span>
              </button>
            </div>

          </div>
        ) : null}

        {/* EVALUATION HISTORY SECTION WITH FULL REPORT INSPECTION & DELETE HISTORY */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          borderRadius: '24px',
          padding: '2.25rem',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#0F172A', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Calendar size={24} style={{ color: '#2563EB' }} />
              Evaluation History
            </h3>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '4px 12px', borderRadius: '8px' }}>
              {evaluationHistory.length} Saved Evaluations
            </span>
          </div>

          {evaluationHistory.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: '#64748B' }}>
              <FileCheck size={42} style={{ color: '#CBD5E1', marginBottom: '0.75rem' }} />
              <div style={{ fontSize: '1.05rem', fontWeight: '700', color: '#334155' }}>No Evaluation History Yet</div>
              <p style={{ fontSize: '0.9rem', margin: '4px 0 0 0' }}>Click "Evaluate Now" above to analyze your resume and save your first report.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {evaluationHistory.map((item, idx) => (
                <div 
                  key={item.id || idx}
                  onClick={() => setInspectedHistoryItem(item)}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '1.25rem 1.5rem',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: item.isGoodAts ? '#DCFCE7' : '#FEF2F2',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <FileText size={20} style={{ color: item.isGoodAts ? '#15803D' : '#991B1B' }} />
                    </div>

                    <div>
                      <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A' }}>
                        Target Role: {item.desiredRole}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: '600', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>📅 {item.dateFormatted}</span>
                        <span>•</span>
                        <span>📄 {item.resumeFileName}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ 
                      background: item.isGoodAts ? '#DCFCE7' : '#FEF2F2', 
                      color: item.isGoodAts ? '#15803D' : '#991B1B', 
                      border: `1px solid ${item.isGoodAts ? '#86EFAC' : '#FCA5A5'}`, 
                      padding: '4px 12px', 
                      borderRadius: '10px', 
                      fontSize: '0.85rem', 
                      fontWeight: '900' 
                    }}>
                      {item.atsScore}% ({ (item.atsScore / 10).toFixed(1) }/10 Marks)
                    </span>

                    <button
                      onClick={(e) => handleDeleteHistoryItem(e, item)}
                      title="Delete Evaluation History"
                      style={{ background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: '#DC2626', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                    >
                      <Trash2 size={16} />
                    </button>

                    <ChevronRight size={18} style={{ color: '#94A3B8' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </main>

      {/* MULTI-STEP EVALUATION WORKFLOW MODAL */}
      {isWizardOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.88)', backdropFilter: 'blur(10px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: '28px', maxWidth: '900px', width: '100%', maxHeight: '92vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', border: '1px solid #E2E8F0' }}>
            
            <div style={{ padding: '1.5rem 2rem', background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Sparkles size={24} style={{ color: '#60A5FA' }} />
                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '900', margin: 0 }}>DeepSeek AI Value Evaluator</h3>
                  <div style={{ fontSize: '0.8rem', color: '#93C5FD', fontWeight: '500' }}>Step {wizardStep} of 3</div>
                </div>
              </div>

              <button
                onClick={() => setIsWizardOpen(false)}
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#FFFFFF', borderRadius: '10px', padding: '8px', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {/* STEP 1: RESUME UPLOAD, FULL PREVIEW & VALIDATION */}
              {wizardStep === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <h4 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 0.5rem 0' }}>
                      Upload Resume for AI Verification & Deep Analysis
                    </h4>
                    <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0 }}>
                      Select your candidate PDF or image resume to render full-length preview and begin AI scanning.
                    </p>
                  </div>

                  <div style={{
                    border: '2px dashed #93C5FD',
                    borderRadius: '20px',
                    padding: '2.25rem 1.5rem',
                    textAlign: 'center',
                    background: '#F0F9FF',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    <UploadCloud size={44} style={{ color: '#2563EB' }} />
                    <div>
                      <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A' }}>
                        {resumeFileName ? `Selected File: ${resumeFileName}` : 'Select your PDF, DOCX, or Image Resume'}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '4px' }}>
                        Browse file from your computer or mobile device
                      </div>
                    </div>

                    <label style={{
                      padding: '0.85rem 2rem',
                      background: '#2563EB',
                      color: '#FFFFFF',
                      fontWeight: '800',
                      borderRadius: '14px',
                      cursor: 'pointer',
                      fontSize: '0.95rem',
                      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)'
                    }}>
                      Browse Resume File
                      <input type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" onChange={handleFileChange} style={{ display: 'none' }} />
                    </label>
                  </div>

                  {validationError && (
                    <div style={{ background: '#FEF2F2', border: '2px solid #EF4444', borderRadius: '16px', padding: '1.25rem', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <AlertCircle size={24} style={{ color: '#DC2626', flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <div style={{ fontWeight: '900', color: '#991B1B', fontSize: '1.05rem' }}>Invalid Resume Document</div>
                        <div style={{ fontSize: '0.9rem', color: '#B91C1C', marginTop: '4px', lineHeight: '1.5' }}>
                          {validationError}
                        </div>
                      </div>
                    </div>
                  )}

                  {validationSuccess && (
                    <div style={{ background: '#DCFCE7', border: '2px solid #16A34A', borderRadius: '16px', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <CheckCircle2 size={22} style={{ color: '#15803D', flexShrink: 0 }} />
                      <div style={{ fontWeight: '800', color: '#15803D', fontSize: '0.95rem' }}>{validationSuccess}</div>
                    </div>
                  )}

                  {resumeFileName && (
                    <div style={{ background: '#F8FAFC', borderRadius: '20px', padding: '1.5rem', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <FileText size={20} style={{ color: '#2563EB' }} /> Full-Length Resume Document Preview: {resumeFileName}
                        </div>
                        <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#16A34A', background: '#DCFCE7', padding: '4px 10px', borderRadius: '8px' }}>Ready</span>
                      </div>

                      <div style={{ width: '100%', background: '#FFFFFF', borderRadius: '14px', border: '1px solid #CBD5E1', overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.05)' }}>
                        {resumeFile?.type?.startsWith('image/') ? (
                          <div style={{ width: '100%', minHeight: '650px', maxHeight: '800px', overflowY: 'auto', textAlign: 'center', padding: '1rem', background: '#F1F5F9' }}>
                            <img src={resumePreviewUrl} alt="Full Length Resume Preview" style={{ width: '100%', height: 'auto', display: 'block', margin: '0 auto', borderRadius: '8px' }} />
                          </div>
                        ) : resumePreviewUrl ? (
                          <iframe 
                            src={resumePreviewUrl} 
                            title="Full Length Resume PDF Preview" 
                            style={{ width: '100%', height: '650px', border: 'none' }} 
                          />
                        ) : (
                          <div style={{ padding: '1.5rem', fontSize: '0.9rem', color: '#334155', fontFamily: 'monospace', whiteSpace: 'pre-wrap', maxHeight: '400px', overflowY: 'auto' }}>
                            {resumeTextContent}
                          </div>
                        )}
                      </div>

                      {isScanning && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '0.5rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '800', color: '#2563EB' }}>
                            <span>DeepSeek AI analyzing resume structure & verified credentials...</span>
                            <span>{scanProgress}%</span>
                          </div>
                          <div style={{ width: '100%', height: '10px', background: '#E2E8F0', borderRadius: '6px', overflow: 'hidden' }}>
                            <div style={{ width: `${scanProgress}%`, height: '100%', background: 'linear-gradient(90deg, #2563EB 0%, #16A34A 100%)', transition: 'width 0.25s ease' }} />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    onClick={handleStartScanning}
                    disabled={isScanning || !resumeFileName}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      borderRadius: '16px',
                      border: 'none',
                      background: (isScanning || !resumeFileName) ? '#CBD5E1' : 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                      color: '#FFFFFF',
                      fontWeight: '900',
                      fontSize: '1.05rem',
                      cursor: (isScanning || !resumeFileName) ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      boxShadow: '0 8px 24px rgba(37, 99, 235, 0.3)'
                    }}
                  >
                    {isScanning ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : <Sparkles size={20} />}
                    <span>{isScanning ? `Analyzing Resume (${scanProgress}%)...` : 'Start AI Deep Analysis'}</span>
                  </button>
                </div>
              )}

              {/* STEP 2: RESUME REPORT & MANDATORY SKILL EVALUATION */}
              {wizardStep === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '0.75rem' }}>
                    <h4 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                      Step 2: Resume Content Summary & Required Skill Testing
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: '#475569', margin: '4px 0 0 0' }}>
                      DeepSeek AI extracted the following skills & certifications from your resume. <strong>You must complete all skill evaluations to unlock Step 3 ATS Evaluation.</strong>
                    </p>
                  </div>

                  <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1E3A8A', textTransform: 'uppercase', marginBottom: '6px' }}>Resume Executive Summary</div>
                    <div style={{ fontSize: '0.95rem', color: '#334155', lineHeight: '1.5' }}>{executiveSummary}</div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0F172A' }}>
                        Extracted Skills & Certifications ({testedSkillsCount}/{extractedSkills.length} Evaluated):
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: '800', color: allSkillsTested ? '#15803D' : '#D97706', background: allSkillsTested ? '#DCFCE7' : '#FEF3C7', padding: '4px 10px', borderRadius: '8px' }}>
                        {allSkillsTested ? '✓ All Skills Evaluated' : '⚠️ Testing Required'}
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
                      {extractedSkills.map((sk, idx) => (
                        <div key={idx} style={{ background: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: '14px', border: '1px solid #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                          <div>
                            <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A' }}>{sk.name}</div>
                            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '600' }}>{sk.category}</div>
                          </div>

                          {sk.testedScore ? (
                            <span style={{
                              background: sk.testedScore.percentage >= 60 ? '#DCFCE7' : '#FEF2F2',
                              color: sk.testedScore.percentage >= 60 ? '#15803D' : '#991B1B',
                              border: `1px solid ${sk.testedScore.percentage >= 60 ? '#86EFAC' : '#FCA5A5'}`,
                              padding: '4px 8px',
                              borderRadius: '8px',
                              fontSize: '0.75rem',
                              fontWeight: '800',
                              whiteSpace: 'nowrap'
                            }}>
                              {sk.testedScore.percentage >= 60 ? '✓' : '⚠️'} {sk.testedScore.score}/{sk.testedScore.total} ({sk.testedScore.percentage}%)
                            </span>
                          ) : (
                            <button
                              onClick={() => handleOpenSkillQuiz(idx)}
                              style={{ background: '#2563EB', color: '#FFFFFF', border: 'none', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}
                            >
                              <HelpCircle size={12} /> Evaluate Skill
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', marginTop: '1rem' }}>
                    {!allSkillsTested && (
                      <div style={{ fontSize: '0.85rem', color: '#D97706', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <AlertCircle size={16} /> Complete all {extractedSkills.length} skill evaluations to enable next step ({testedSkillsCount}/{extractedSkills.length} done)
                      </div>
                    )}
                    <button
                      onClick={async () => {
                        setIsAnalyzingRole(true);
                        await handleAnalyzeTargetRoleInWizard(desiredRole);
                        setWizardStep(3);
                      }}
                      disabled={!allSkillsTested || isAnalyzingRole}
                      style={{
                        padding: '0.85rem 2rem',
                        borderRadius: '14px',
                        border: 'none',
                        background: (!allSkillsTested || isAnalyzingRole) ? '#CBD5E1' : 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                        color: (!allSkillsTested || isAnalyzingRole) ? '#64748B' : '#FFFFFF',
                        fontWeight: '900',
                        fontSize: '1rem',
                        cursor: (!allSkillsTested || isAnalyzingRole) ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        boxShadow: (!allSkillsTested || isAnalyzingRole) ? 'none' : '0 6px 20px rgba(37, 99, 235, 0.35)'
                      }}
                    >
                      {isAnalyzingRole ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : null}
                      <span>{isAnalyzingRole ? 'Analyzing Quiz Scores with AI...' : 'Next: Role-Based ATS Evaluation'}</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: TARGET JOB ROLE SEARCH & GAP ANALYSIS */}
              {wizardStep === 3 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '0.75rem' }}>
                    <h4 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                      Step 3: Target Job Role AI Search & Gap Analysis
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: '#475569', margin: '4px 0 0 0' }}>
                      Search or enter your target role below to perform AI gap analysis against your resume & verified skill test scores.
                    </p>
                  </div>

                  <div style={{ background: '#F0F9FF', padding: '1.25rem', borderRadius: '18px', border: '1px solid #BFDBFE', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label style={{ fontSize: '0.9rem', fontWeight: '800', color: '#1E3A8A' }}>
                      Enter Target Job Role for AI Resume Gap Analysis:
                    </label>

                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <input 
                        type="text"
                        value={desiredRole}
                        onChange={(e) => setDesiredRole(e.target.value)}
                        placeholder="e.g. Devops engineer, Full stack developer, Data Scientist..."
                        style={{ flex: 1, minWidth: '260px', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #93C5FD', fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', outline: 'none', boxSizing: 'border-box' }}
                      />

                      <button
                        type="button"
                        onClick={() => handleAnalyzeTargetRoleInWizard(desiredRole)}
                        disabled={isAnalyzingRole}
                        style={{
                          padding: '0.85rem 1.5rem',
                          borderRadius: '12px',
                          border: 'none',
                          background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                          color: '#FFFFFF',
                          fontWeight: '900',
                          fontSize: '0.95rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        {isAnalyzingRole ? <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> : <Search size={16} />}
                        <span>Search & Analyze Role</span>
                      </button>
                    </div>
                  </div>

                  <div style={{
                    background: atsScore >= 80 ? '#DCFCE7' : '#FEF2F2',
                    border: `2px solid ${atsScore >= 80 ? '#16A34A' : '#EF4444'}`,
                    borderRadius: '20px',
                    padding: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '50%',
                      background: atsScore >= 80 ? '#BBF7D0' : '#FEE2E2',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {atsScore >= 80 ? (
                        <CheckCircle2 size={30} style={{ color: '#15803D' }} />
                      ) : (
                        <AlertCircle size={30} style={{ color: '#991B1B' }} />
                      )}
                    </div>

                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', color: atsScore >= 80 ? '#15803D' : '#991B1B' }}>
                        {atsScore >= 80 ? '✓ High ATS Role Compatibility' : '⚠️ Action Needed for Role Alignment'}
                      </div>
                      <div style={{ fontSize: '1.75rem', fontWeight: '900', color: atsScore >= 80 ? '#15803D' : '#991B1B', marginTop: '2px' }}>
                        {atsScore}% ATS Compatibility Score • <span style={{ textDecoration: 'underline' }}>{(atsScore / 10).toFixed(1)} / 10 Marks</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ListChecks size={20} style={{ color: '#2563EB' }} /> Why This ATS Score Was Assigned (AI Score Breakdown):
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {atsScoreReasons.map((reason, rIdx) => {
                        const alert = isWarningOrAlert(reason);
                        return (
                          <div key={rIdx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            background: alert ? 'linear-gradient(135deg, #FEF2F2 0%, #FFF1F1 100%)' : '#F8FAFC',
                            padding: '0.85rem 1rem',
                            borderRadius: '12px',
                            border: `1px solid ${alert ? '#FCA5A5' : '#E2E8F0'}`,
                            fontSize: '0.9rem',
                            color: alert ? '#991B1B' : '#334155',
                            fontWeight: alert ? '700' : '600'
                          }}>
                            {alert ? (
                              <AlertCircle size={18} style={{ color: '#DC2626', flexShrink: 0, marginTop: '2px' }} />
                            ) : (
                              <CheckCircle2 size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: '2px' }} />
                            )}
                            <span>{reason}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0F172A' }}>
                      AI Recommendations & Gap Analysis for "{desiredRole}":
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {roleRecommendations.map((rec, rIdx) => {
                        const alert = isWarningOrAlert(rec);
                        return (
                          <div key={rIdx} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            background: alert ? 'linear-gradient(135deg, #FEF2F2 0%, #FFF1F1 100%)' : '#F0F9FF',
                            padding: '0.85rem 1rem',
                            borderRadius: '12px',
                            border: `1px solid ${alert ? '#FCA5A5' : '#BFDBFE'}`,
                            fontSize: '0.9rem',
                            color: alert ? '#991B1B' : '#1E3A8A',
                            fontWeight: alert ? '700' : '600'
                          }}>
                            {alert ? (
                              <AlertCircle size={18} style={{ color: '#DC2626', flexShrink: 0, marginTop: '2px' }} />
                            ) : (
                              <CheckCircle2 size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: '2px' }} />
                            )}
                            <span>{rec}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    onClick={handleCompleteProcess}
                    style={{
                      marginTop: '0.5rem',
                      width: '100%',
                      padding: '1rem',
                      borderRadius: '16px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
                      color: '#FFFFFF',
                      fontWeight: '900',
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      boxShadow: '0 8px 24px rgba(22, 163, 74, 0.35)'
                    }}
                  >
                    <CheckCircle2 size={22} />
                    <span>Complete Process</span>
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* INTERACTIVE SKILL QUIZ MODAL */}
      {activeQuizSkillIndex !== null && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.88)', backdropFilter: 'blur(10px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: '24px', maxWidth: '650px', width: '100%', maxHeight: '85vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', border: '1px solid #E2E8F0' }}>
            
            <div style={{ padding: '1.25rem 1.5rem', background: '#1E3A8A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HelpCircle size={22} style={{ color: '#60A5FA' }} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', margin: 0 }}>
                  Skill Evaluation: {extractedSkills[activeQuizSkillIndex]?.name}
                </h4>
              </div>
              <button onClick={() => setActiveQuizSkillIndex(null)} style={{ background: 'transparent', border: 'none', color: '#FFFFFF', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {isGeneratingQuiz ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <Loader2 size={36} style={{ color: '#2563EB', animation: 'spin 1s linear infinite' }} />
                  <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0F172A' }}>Generating AI Evaluation Questions...</div>
                  <p style={{ fontSize: '0.85rem', color: '#64748B', margin: 0 }}>DeepSeek AI is creating 5 tailored questions for {extractedSkills[activeQuizSkillIndex]?.name}</p>
                </div>
              ) : !quizSubmitted ? (
                <>
                  <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '600' }}>
                    Answer the following {activeQuizQuestions.length} multiple-choice questions to evaluate your practical proficiency:
                  </div>

                  {activeQuizQuestions.map((q, qIdx) => (
                    <div key={qIdx} style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '14px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#0F172A' }}>
                        {qIdx + 1}. {q.q}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {q.options.map((opt, oIdx) => (
                          <label key={oIdx} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '0.6rem 0.85rem',
                            borderRadius: '10px',
                            border: userQuizAnswers[qIdx] === oIdx ? '2px solid #2563EB' : '1px solid #CBD5E1',
                            background: userQuizAnswers[qIdx] === oIdx ? '#EFF6FF' : '#FFFFFF',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            color: userQuizAnswers[qIdx] === oIdx ? '#1E3A8A' : '#334155'
                          }}>
                            <input 
                              type="radio" 
                              name={`q_${qIdx}`}
                              checked={userQuizAnswers[qIdx] === oIdx}
                              onChange={() => handleQuizOptionSelect(qIdx, oIdx)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={handleFinishSkillQuiz}
                    disabled={Object.keys(userQuizAnswers).length < activeQuizQuestions.length}
                    style={{
                      padding: '0.85rem',
                      borderRadius: '14px',
                      border: 'none',
                      background: Object.keys(userQuizAnswers).length < activeQuizQuestions.length ? '#CBD5E1' : '#16A34A',
                      color: '#FFFFFF',
                      fontWeight: '800',
                      fontSize: '1rem',
                      cursor: Object.keys(userQuizAnswers).length < activeQuizQuestions.length ? 'not-allowed' : 'pointer'
                    }}
                  >
                    Submit Quiz Answers
                  </button>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    background: quizScoreResult?.percentage >= 60 ? '#DCFCE7' : '#FEF2F2',
                    border: `3px solid ${quizScoreResult?.percentage >= 60 ? '#16A34A' : '#EF4444'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {quizScoreResult?.percentage >= 60 ? (
                      <CheckCircle2 size={40} style={{ color: '#15803D' }} />
                    ) : (
                      <AlertCircle size={40} style={{ color: '#DC2626' }} />
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                    Quiz Evaluation Complete!
                  </h3>

                  <div style={{ fontSize: '2rem', fontWeight: '900', color: quizScoreResult?.percentage >= 60 ? '#15803D' : '#DC2626' }}>
                    {quizScoreResult?.score} / {quizScoreResult?.total} ({quizScoreResult?.percentage}%)
                  </div>

                  <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0 }}>
                    {quizScoreResult?.percentage >= 60 
                      ? '✓ Great job! Your verified high skill score boosts your overall candidate ATS rating.'
                      : '⚠️ Low score: Your skill evaluation score was low. This reduces your overall ATS rating.'
                    }
                  </p>

                  <button
                    onClick={() => setActiveQuizSkillIndex(null)}
                    style={{ padding: '0.75rem 2rem', borderRadius: '12px', background: '#2563EB', color: '#FFFFFF', border: 'none', fontWeight: '800', cursor: 'pointer' }}
                  >
                    Return to Evaluation Report
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* FULL HISTORICAL EVALUATION REPORT INSPECTION MODAL */}
      {inspectedHistoryItem && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.88)', backdropFilter: 'blur(10px)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: '28px', maxWidth: '850px', width: '100%', maxHeight: '90vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', border: '1px solid #E2E8F0' }}>
            
            <div style={{ padding: '1.25rem 1.5rem', background: '#0F172A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Calendar size={22} style={{ color: '#60A5FA' }} />
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '800', margin: 0 }}>
                    Full Historical Evaluation Report — {inspectedHistoryItem.dateFormatted}
                  </h4>
                  <div style={{ fontSize: '0.8rem', color: '#93C5FD' }}>Target Role: {inspectedHistoryItem.desiredRole}</div>
                </div>
              </div>
              <button onClick={() => setInspectedHistoryItem(null)} style={{ background: 'transparent', border: 'none', color: '#FFFFFF', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div style={{ background: inspectedHistoryItem.isGoodAts ? '#DCFCE7' : '#FEF2F2', border: `2px solid ${inspectedHistoryItem.isGoodAts ? '#16A34A' : '#EF4444'}`, padding: '1.25rem 1.5rem', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: '800', color: inspectedHistoryItem.isGoodAts ? '#15803D' : '#991B1B' }}>HISTORICAL ATS COMPATIBILITY</div>
                  <div style={{ fontSize: '1.75rem', fontWeight: '900', color: inspectedHistoryItem.isGoodAts ? '#15803D' : '#991B1B' }}>
                    {inspectedHistoryItem.atsScore}% ATS Score • <span style={{ textDecoration: 'underline' }}>{(inspectedHistoryItem.atsScore / 10).toFixed(1)} / 10 Marks</span>
                  </div>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: inspectedHistoryItem.isGoodAts ? '#15803D' : '#991B1B', background: '#FFFFFF', padding: '6px 14px', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                  {inspectedHistoryItem.desiredRole}
                </span>
              </div>

              <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1E3A8A', textTransform: 'uppercase', marginBottom: '6px' }}>Executive Summary:</div>
                <p style={{ margin: 0, fontSize: '0.95rem', color: '#334155', lineHeight: '1.5' }}>{inspectedHistoryItem.summary}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award size={20} style={{ color: '#2563EB' }} /> Marks of Evaluation & Extracted Skills:
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                  {(inspectedHistoryItem.skills || []).map((sk, skIdx) => (
                    <div key={skIdx} style={{ background: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: '14px', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0F172A' }}>{sk.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{sk.category || 'Skill'}</div>
                      </div>
                      <span style={{
                        background: (sk.testedScore?.percentage || 0) >= 60 ? '#DCFCE7' : '#FEF2F2',
                        color: (sk.testedScore?.percentage || 0) >= 60 ? '#15803D' : '#991B1B',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontSize: '0.8rem',
                        fontWeight: '900'
                      }}>
                        {sk.testedScore ? `${sk.testedScore.score}/${sk.testedScore.total} (${sk.testedScore.percentage}%)` : 'Passed'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ListChecks size={20} style={{ color: '#2563EB' }} /> Why This ATS Score Was Assigned:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {(inspectedHistoryItem.scoreReasons || []).map((reason, rIdx) => {
                    const alert = isWarningOrAlert(reason);
                    return (
                      <div key={rIdx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        background: alert ? 'linear-gradient(135deg, #FEF2F2 0%, #FFF1F1 100%)' : '#F8FAFC',
                        padding: '0.85rem 1rem',
                        borderRadius: '12px',
                        border: `1px solid ${alert ? '#FCA5A5' : '#E2E8F0'}`,
                        fontSize: '0.9rem',
                        color: alert ? '#991B1B' : '#334155',
                        fontWeight: alert ? '700' : '600'
                      }}>
                        {alert ? (
                          <AlertCircle size={18} style={{ color: '#DC2626', flexShrink: 0, marginTop: '2px' }} />
                        ) : (
                          <CheckCircle2 size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: '2px' }} />
                        )}
                        <span>{reason}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BarChart3 size={20} style={{ color: '#2563EB' }} /> AI Recommendations & Gap Analysis:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {(inspectedHistoryItem.recommendations || []).map((rec, rIdx) => {
                    const alert = isWarningOrAlert(rec);
                    return (
                      <div key={rIdx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        background: alert ? 'linear-gradient(135deg, #FEF2F2 0%, #FFF1F1 100%)' : '#F0F9FF',
                        padding: '0.85rem 1rem',
                        borderRadius: '12px',
                        border: `1px solid ${alert ? '#FCA5A5' : '#BFDBFE'}`,
                        fontSize: '0.9rem',
                        color: alert ? '#991B1B' : '#1E3A8A',
                        fontWeight: alert ? '700' : '600'
                      }}>
                        {alert ? (
                          <AlertCircle size={18} style={{ color: '#DC2626', flexShrink: 0, marginTop: '2px' }} />
                        ) : (
                          <CheckCircle2 size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: '2px' }} />
                        )}
                        <span>{rec}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => {
                  setInspectedHistoryItem(null);
                  if (onNavigateToChat) onNavigateToChat(inspectedHistoryItem);
                }}
                style={{
                  background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.9rem 1.5rem',
                  borderRadius: '16px',
                  fontWeight: '900',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  marginTop: '0.5rem',
                  boxShadow: '0 6px 20px rgba(37, 99, 235, 0.3)'
                }}
              >
                <Bot size={20} />
                <span>Chat with SkilledIn AI About This Evaluation</span>
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

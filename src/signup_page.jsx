import React, { useState } from 'react';
import { User, Mail, Phone, Briefcase, Building2, Lock, Eye, EyeOff, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';
import { auth, db, createUserWithEmailAndPassword, updateProfile, doc, setDoc, serverTimestamp, googleProvider, signInWithPopup, getDoc } from './firebase';
import { clearDeletedUserData } from './utils/userCleanup';

export default function SignupPage({ onNavigateToLogin, onSignupSuccess }) {
  const [role, setRole] = useState('jobseeker'); // 'jobseeker' or 'recruiter'
  
  // Common fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Recruiter specific fields
  const [companyRole, setCompanyRole] = useState('');
  const [companyName, setCompanyName] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Google sign-up: after OAuth, show a role-picker step
  const [googleUser, setGoogleUser] = useState(null); // holds the Firebase user after Google auth
  const [googleStep, setGoogleStep] = useState(false); // true = show role-picker for Google user
  const [googlePhone, setGooglePhone] = useState('');
  const [googleCompanyRole, setGoogleCompanyRole] = useState('');
  const [googleCompanyName, setGoogleCompanyName] = useState('');
  const [googleRole, setGoogleRole] = useState('jobseeker');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName || !email || !phoneNumber || !password) {
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    if (role === 'recruiter' && (!companyRole || !companyName)) {
      setErrorMessage('Please fill out your Role in Company and Company Name.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Create User in Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Purge any stale leftover data from previous deleted account sessions with this email/uid
      clearDeletedUserData(user.uid, email);

      // 2. Update Firebase Auth Display Name
      await updateProfile(user, {
        displayName: fullName
      });

      // 3. Save User Profile Data - ONLY details present on the signup form for each role
      let firestoreProfileData;
      let userProfileData;

      if (role === 'recruiter') {
        firestoreProfileData = {
          uid: user.uid,
          fullName,
          companyRole,
          companyName,
          phoneNumber,
          email,
          createdAt: serverTimestamp()
        };
        userProfileData = {
          uid: user.uid,
          fullName,
          companyRole,
          companyName,
          phoneNumber,
          email,
          role: 'recruiter',
          createdAt: new Date().toISOString()
        };
      } else {
        firestoreProfileData = {
          uid: user.uid,
          fullName,
          phoneNumber,
          email,
          status: 'Unverified',
          createdAt: serverTimestamp()
        };
        userProfileData = {
          uid: user.uid,
          fullName,
          phoneNumber,
          email,
          role: 'jobseeker',
          status: 'Unverified',
          createdAt: new Date().toISOString()
        };
      }

      // Always save locally to guarantee persistence
      try {
        localStorage.setItem(`skilledin_user_${user.uid}`, JSON.stringify(userProfileData));
        localStorage.setItem(`skilledin_user_${email}`, JSON.stringify(userProfileData));
      } catch (e) {
        console.warn('LocalStorage error:', e);
      }

      // Save ONLY to the role-specific Firestore collection (jobseekers or recruiters, NOT users)
      const collectionName = role === 'recruiter' ? 'recruiters' : 'jobseekers';
      try {
        await setDoc(doc(db, collectionName, user.uid), firestoreProfileData);
      } catch (dbError) {
        console.warn('Firestore database write notice:', dbError);
      }

      setIsLoading(false);
      
      // Requirement: Pop up message after signup showing success and redirect to login page
      alert('You have signed into skilledin successfully');
      
      if (onNavigateToLogin) {
        onNavigateToLogin();
      } else if (onSignupSuccess) {
        onSignupSuccess(userProfileData);
      }
    } catch (error) {
      setIsLoading(false);
      console.error('Firebase Signup Error:', error);
      
      let msg = error.message;
      if (error.code === 'auth/email-already-in-use') {
        msg = 'This email address is already registered. Please log in.';
      } else if (error.code === 'auth/weak-password') {
        msg = 'Password should be at least 6 characters long.';
      } else if (error.code === 'auth/invalid-email') {
        msg = 'Please enter a valid email address.';
      } else if (error.code === 'auth/invalid-api-key' || error.code === 'auth/api-key-not-valid') {
        msg = 'Firebase configuration key needed in .env.local (VITE_FIREBASE_API_KEY).';
      }
      setErrorMessage(msg);
    }
  };

  // Step 1: Authenticate with Google, then show role picker
  const handleGoogleSignUp = async () => {
    setErrorMessage('');
    setIsGoogleLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Check if the user already has a profile
      const seekerDoc = await getDoc(doc(db, 'jobseekers', user.uid));
      if (seekerDoc.exists()) {
        // Existing user — just log them in
        setIsGoogleLoading(false);
        if (onSignupSuccess) onSignupSuccess({ ...seekerDoc.data(), role: 'jobseeker' });
        return;
      }
      const recruiterDoc = await getDoc(doc(db, 'recruiters', user.uid));
      if (recruiterDoc.exists()) {
        setIsGoogleLoading(false);
        if (onSignupSuccess) onSignupSuccess({ ...recruiterDoc.data(), role: 'recruiter' });
        return;
      }

      // New Google user — show role picker step
      setGoogleUser(user);
      setGoogleStep(true);
      setIsGoogleLoading(false);
    } catch (error) {
      setIsGoogleLoading(false);
      console.error('Google Sign-Up Error:', error);

      let msg = 'Google sign-up failed. Please try again.';
      if (error.code === 'auth/popup-closed-by-user') {
        msg = 'Sign-up popup was closed. Please try again.';
      } else if (error.code === 'auth/popup-blocked') {
        msg = 'Sign-up popup was blocked by your browser. Please allow popups and try again.';
      } else if (error.code === 'auth/cancelled-popup-request') {
        return;
      }
      setErrorMessage(msg);
    }
  };

  // Step 2: Save profile after Google sign-up role selection
  const handleGoogleProfileSave = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!googlePhone) {
      setErrorMessage('Please enter your phone number.');
      return;
    }
    if (googleRole === 'recruiter' && (!googleCompanyRole || !googleCompanyName)) {
      setErrorMessage('Please fill out your Role in Company and Company Name.');
      return;
    }

    setIsLoading(true);

    try {
      const user = googleUser;
      const displayName = user.displayName || 'SkilledIn User';
      const userEmail = user.email || '';

      let firestoreProfileData;
      let userProfileData;

      if (googleRole === 'recruiter') {
        firestoreProfileData = {
          uid: user.uid,
          fullName: displayName,
          companyRole: googleCompanyRole,
          companyName: googleCompanyName,
          phoneNumber: googlePhone,
          email: userEmail,
          authProvider: 'google',
          createdAt: serverTimestamp()
        };
        userProfileData = {
          uid: user.uid,
          fullName: displayName,
          companyRole: googleCompanyRole,
          companyName: googleCompanyName,
          phoneNumber: googlePhone,
          email: userEmail,
          role: 'recruiter',
          authProvider: 'google',
          createdAt: new Date().toISOString()
        };
      } else {
        firestoreProfileData = {
          uid: user.uid,
          fullName: displayName,
          phoneNumber: googlePhone,
          email: userEmail,
          status: 'Unverified',
          authProvider: 'google',
          createdAt: serverTimestamp()
        };
        userProfileData = {
          uid: user.uid,
          fullName: displayName,
          phoneNumber: googlePhone,
          email: userEmail,
          role: 'jobseeker',
          status: 'Unverified',
          authProvider: 'google',
          createdAt: new Date().toISOString()
        };
      }

      try {
        localStorage.setItem(`skilledin_user_${user.uid}`, JSON.stringify(userProfileData));
        localStorage.setItem(`skilledin_user_${userEmail}`, JSON.stringify(userProfileData));
      } catch (e) {
        console.warn('LocalStorage error:', e);
      }

      const collectionName = googleRole === 'recruiter' ? 'recruiters' : 'jobseekers';
      try {
        await setDoc(doc(db, collectionName, user.uid), firestoreProfileData);
      } catch (dbError) {
        console.warn('Firestore write notice:', dbError);
      }

      setIsLoading(false);
      alert('You have signed into skilledin successfully');

      if (onSignupSuccess) {
        onSignupSuccess(userProfileData);
      }
    } catch (error) {
      setIsLoading(false);
      console.error('Google Profile Save Error:', error);
      setErrorMessage('Failed to save your profile. Please try again.');
    }
  };

  // ── Google role-picker step ─────────────────────────────────────────────────
  if (googleStep && googleUser) {
    return (
      <div className="auth-card signup-card">
        <div className="auth-header">
          <img
            src="/logo.jpeg"
            alt="SkilledIn Logo"
            className="auth-brand-logo"
            onError={(e) => { e.target.src = '/logo.png'; }}
          />
          <h2 className="auth-title">Almost There!</h2>
          <p className="auth-subtitle">
            Hi {googleUser.displayName?.split(' ')[0] || 'there'}, just a few more details to complete your profile.
          </p>
        </div>

        <form onSubmit={handleGoogleProfileSave} className="auth-form">
          {errorMessage && (
            <div style={{ padding: '10px 14px', borderRadius: '10px', backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', color: '#991B1B', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Role Selection */}
          <div className="form-group">
            <label className="form-label">I am joining as a</label>
            <div className="role-selector">
              <button
                type="button"
                className={`role-pill ${googleRole === 'jobseeker' ? 'active' : ''}`}
                onClick={() => setGoogleRole('jobseeker')}
              >
                Job Seeker
              </button>
              <button
                type="button"
                className={`role-pill ${googleRole === 'recruiter' ? 'active' : ''}`}
                onClick={() => setGoogleRole('recruiter')}
              >
                Recruiter
              </button>
            </div>
          </div>

          {/* Phone Number */}
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <div className="input-wrapper">
              <input
                type="tel"
                className="form-input"
                placeholder="+1 (555) 000-0000"
                value={googlePhone}
                onChange={(e) => setGooglePhone(e.target.value)}
                required
              />
              <Phone className="input-icon" size={18} />
            </div>
          </div>

          {/* Recruiter-Specific Fields */}
          {googleRole === 'recruiter' && (
            <>
              <div className="form-group">
                <label className="form-label">Role in the Company</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. HR Manager"
                    value={googleCompanyRole}
                    onChange={(e) => setGoogleCompanyRole(e.target.value)}
                    required
                  />
                  <Briefcase className="input-icon" size={18} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Company Name</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Acme Tech"
                    value={googleCompanyName}
                    onChange={(e) => setGoogleCompanyName(e.target.value)}
                    required
                  />
                  <Building2 className="input-icon" size={18} />
                </div>
              </div>
            </>
          )}

          <button type="submit" className="btn-primary" disabled={isLoading} style={{ marginTop: '0.5rem' }}>
            {isLoading ? (
              <span>Saving Profile...</span>
            ) : (
              <>
                <ArrowRight size={18} />
                <span>Complete Sign Up</span>
              </>
            )}
          </button>
        </form>
      </div>
    );
  }

  // ── Main sign-up form ───────────────────────────────────────────────────────
  return (
    <div className="auth-card signup-card">
      <div className="auth-header">
        <img 
          src="/logo.jpeg" 
          alt="SkilledIn Logo" 
          className="auth-brand-logo" 
          onError={(e) => { e.target.src = '/logo.png'; }}
        />
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join SkilledIn to analyze resumes with AI intelligence</p>
      </div>

      {/* Google Sign-Up Button — outside the email form */}
      <div style={{ marginBottom: '1.25rem' }}>
        {errorMessage && !isLoading && (
          <div style={{ padding: '10px 14px', borderRadius: '10px', backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', color: '#991B1B', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{errorMessage}</span>
          </div>
        )}

        <button
          type="button"
          className="btn-google"
          onClick={handleGoogleSignUp}
          disabled={isGoogleLoading || isLoading}
          aria-label="Sign up with Google"
        >
          {isGoogleLoading ? (
            <span>Connecting to Google...</span>
          ) : (
            <>
              <svg className="google-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Sign up with Google</span>
            </>
          )}
        </button>
      </div>

      {/* Divider */}
      <div className="auth-divider" style={{ marginBottom: '1.25rem' }}>
        <span className="auth-divider-line"></span>
        <span className="auth-divider-text">or sign up with email</span>
        <span className="auth-divider-line"></span>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        {errorMessage && isLoading === false && (
          <div style={{ padding: '10px 14px', borderRadius: '10px', backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', color: '#991B1B', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Role Selection Toggle */}
        <div className="form-group">
          <label className="form-label">I am joining as a</label>
          <div className="role-selector">
            <button
              type="button"
              className={`role-pill ${role === 'jobseeker' ? 'active' : ''}`}
              onClick={() => setRole('jobseeker')}
            >
              Job Seeker
            </button>
            <button
              type="button"
              className={`role-pill ${role === 'recruiter' ? 'active' : ''}`}
              onClick={() => setRole('recruiter')}
            >
              Recruiter
            </button>
          </div>
        </div>

        <div className="form-grid">
          {/* Full Name (All Roles) */}
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div className="input-wrapper">
              <input
                type="text"
                className="form-input"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <User className="input-icon" size={18} />
            </div>
          </div>

          {/* Phone Number (All Roles) */}
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <div className="input-wrapper">
              <input
                type="tel"
                className="form-input"
                placeholder="+1 (555) 000-0000"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
              <Phone className="input-icon" size={18} />
            </div>
          </div>

          {/* Recruiter-Specific Fields */}
          {role === 'recruiter' && (
            <>
              <div className="form-group">
                <label className="form-label">Role in the Company</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. HR Manager"
                    value={companyRole}
                    onChange={(e) => setCompanyRole(e.target.value)}
                    required
                  />
                  <Briefcase className="input-icon" size={18} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Company Name</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Acme Tech"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                  />
                  <Building2 className="input-icon" size={18} />
                </div>
              </div>
            </>
          )}

          {/* Email Address (All Roles) */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-wrapper">
              <input
                type="email"
                className="form-input"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Mail className="input-icon" size={18} />
            </div>
          </div>

          {/* Password (All Roles) */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Create strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Lock className="input-icon" size={18} />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={isLoading || isGoogleLoading} style={{ marginTop: '0.5rem' }}>
          {isLoading ? (
            <span>Creating Account...</span>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Sign Up as {role === 'recruiter' ? 'Recruiter' : 'Job Seeker'}</span>
            </>
          )}
        </button>
      </form>

      {/* Button to go back to Login */}
      <div className="auth-footer">
        <span>Already have an account?</span>
        <button
          type="button"
          className="auth-switch-btn"
          onClick={onNavigateToLogin}
        >
          Log In
        </button>
      </div>
    </div>
  );
}

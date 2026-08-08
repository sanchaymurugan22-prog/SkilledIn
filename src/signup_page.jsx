import React, { useState } from 'react';
import { User, Mail, Phone, Briefcase, Building2, Lock, Eye, EyeOff, Sparkles, AlertCircle } from 'lucide-react';
import { auth, db, createUserWithEmailAndPassword, updateProfile, doc, setDoc, serverTimestamp } from './firebase';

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
  const [errorMessage, setErrorMessage] = useState('');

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

      <form onSubmit={handleSubmit} className="auth-form">
        {errorMessage && (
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

        <button type="submit" className="btn-primary" disabled={isLoading} style={{ marginTop: '0.5rem' }}>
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

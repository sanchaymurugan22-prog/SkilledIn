import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { auth, signInWithEmailAndPassword, setPersistence, browserLocalPersistence, browserSessionPersistence, googleProvider, signInWithPopup } from './firebase';

export default function LoginPage({ onNavigateToSignup, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    setIsLoading(true);

    try {
      // Set session persistence based on Remember Me checkbox
      const mode = rememberMe ? browserLocalPersistence : browserSessionPersistence;
      await setPersistence(auth, mode);
      localStorage.setItem('skilledin_remember_me', rememberMe ? 'true' : 'false');

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      setIsLoading(false);

      if (onLoginSuccess) {
        onLoginSuccess(user);
      }
    } catch (error) {
      setIsLoading(false);
      console.error('Firebase Login Error:', error);
      
      let msg = error.message;
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        msg = 'Invalid email or password. Please check your credentials and try again.';
      } else if (error.code === 'auth/invalid-email') {
        msg = 'Please enter a valid email address.';
      } else if (error.code === 'auth/too-many-requests') {
        msg = 'Access disabled due to many failed attempts. Reset your password or try again later.';
      }
      setErrorMessage(msg);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setIsGoogleLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      setIsGoogleLoading(false);

      if (onLoginSuccess) {
        onLoginSuccess(user);
      }
    } catch (error) {
      setIsGoogleLoading(false);
      console.error('Google Sign-In Error:', error);

      let msg = 'Google sign-in failed. Please try again.';
      if (error.code === 'auth/popup-closed-by-user') {
        msg = 'Sign-in popup was closed. Please try again.';
      } else if (error.code === 'auth/popup-blocked') {
        msg = 'Sign-in popup was blocked by your browser. Please allow popups and try again.';
      } else if (error.code === 'auth/cancelled-popup-request') {
        return; // silently ignore concurrent popup requests
      }
      setErrorMessage(msg);
    }
  };

  return (
    <div className="auth-card login-card">
      <div className="auth-header">
        <img 
          src="/logo.jpeg" 
          alt="SkilledIn Logo" 
          className="auth-brand-logo" 
          onError={(e) => { e.target.src = '/logo.png'; }}
        />
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Log in to analyze resumes with AI intelligence</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        {errorMessage && (
          <div style={{ padding: '10px 14px', borderRadius: '10px', backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', color: '#991B1B', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Google Sign-In Button */}
        <button
          type="button"
          className="btn-google"
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading || isLoading}
          aria-label="Sign in with Google"
        >
          {isGoogleLoading ? (
            <span>Signing in...</span>
          ) : (
            <>
              <svg className="google-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Sign in with Google</span>
            </>
          )}
        </button>

        {/* Divider */}
        <div className="auth-divider">
          <span className="auth-divider-line"></span>
          <span className="auth-divider-text">or continue with email</span>
          <span className="auth-divider-line"></span>
        </div>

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

        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              className="form-input"
              placeholder="••••••••"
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

        <div className="form-options">
          <label className="remember-me">
            <input
              type="checkbox"
              className="custom-checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>
          <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Password reset email sent.'); }} className="forgot-link">
            Forgot password?
          </a>
        </div>

        <button type="submit" className="btn-primary" disabled={isLoading || isGoogleLoading}>
          {isLoading ? (
            <span>Signing in...</span>
          ) : (
            <>
              <span>Log In</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      {/* Signup button for new users */}
      <div className="auth-footer">
        <span>Don't have an account?</span>
        <button
          type="button"
          className="auth-switch-btn"
          onClick={onNavigateToSignup}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}

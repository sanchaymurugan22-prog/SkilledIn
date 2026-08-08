import React, { useState, useEffect } from 'react';
import SplashScreen from './splash_screen';
import LoginPage from './login_page';
import SignupPage from './signup_page';
import JobseekerMain from './jobseeker_main';
import RecruiterMain from './recruiter_main';
import { auth, db, onAuthStateChanged, signOut, doc, getDoc } from './firebase';

export default function App() {
  const [currentPage, setCurrentPage] = useState('splash');
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);

  // Firebase Auth state listener & Firestore profile fetcher from role collections
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        try {
          // 1. Check 'jobseekers' collection first
          let profileDoc = await getDoc(doc(db, 'jobseekers', firebaseUser.uid));
          if (profileDoc.exists()) {
            setUserProfile({ ...profileDoc.data(), role: 'jobseeker' });
          } else {
            // 2. Check 'recruiters' collection
            profileDoc = await getDoc(doc(db, 'recruiters', firebaseUser.uid));
            if (profileDoc.exists()) {
              setUserProfile({ ...profileDoc.data(), role: 'recruiter' });
            } else {
              // 3. Check LocalStorage backup
              const localData = localStorage.getItem(`skilledin_user_${firebaseUser.uid}`) || localStorage.getItem(`skilledin_user_${firebaseUser.email}`);
              if (localData) {
                setUserProfile(JSON.parse(localData));
              } else {
                setUserProfile({
                  fullName: firebaseUser.displayName || 'SkilledIn User',
                  email: firebaseUser.email,
                  role: 'jobseeker'
                });
              }
            }
          }
        } catch (err) {
          console.warn('Firestore fetch notice, using fallback:', err);
          const localData = localStorage.getItem(`skilledin_user_${firebaseUser.uid}`) || localStorage.getItem(`skilledin_user_${firebaseUser.email}`);
          if (localData) {
            setUserProfile(JSON.parse(localData));
          } else {
            setUserProfile({
              fullName: firebaseUser.displayName || 'SkilledIn User',
              email: firebaseUser.email,
              role: 'jobseeker'
            });
          }
        }
        
        // Navigate to main role dashboard if not on splash
        if (currentPage !== 'splash') {
          setCurrentPage('dashboard');
        }
      } else {
        setUser(null);
        setUserProfile(null);
        if (currentPage === 'dashboard') {
          setCurrentPage('login');
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Sync with browser history popstate (Browser main back / forward button)
  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state && event.state.page) {
        setCurrentPage(event.state.page);
      } else {
        const hash = window.location.hash.replace('#', '');
        if (hash === 'signup') {
          setCurrentPage('signup');
        } else if (hash === 'login') {
          setCurrentPage('login');
        } else if (hash === 'dashboard') {
          setCurrentPage('dashboard');
        } else {
          setCurrentPage('login');
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // When Splash Screen finishes after 3 seconds
  const handleSplashFinish = () => {
    if (user) {
      setCurrentPage('dashboard');
      window.history.replaceState({ page: 'dashboard' }, '', '#dashboard');
    } else {
      setCurrentPage('login');
      window.history.replaceState({ page: 'login' }, '', '#login');
    }
  };

  // Clicking Sign Up button on Login Page -> pushes new state to browser history
  const handleNavigateToSignup = () => {
    setCurrentPage('signup');
    window.history.pushState({ page: 'signup' }, '', '#signup');
  };

  // Clicking Log In on Signup Page -> goes back in browser history if available
  const handleNavigateToLogin = () => {
    if (window.history.state?.page === 'signup') {
      window.history.back();
    } else {
      setCurrentPage('login');
      window.history.pushState({ page: 'login' }, '', '#login');
    }
  };

  const handleLoginSuccess = (firebaseUser) => {
    setUser(firebaseUser);
    setCurrentPage('dashboard');
    window.history.pushState({ page: 'dashboard' }, '', '#dashboard');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    }
    localStorage.removeItem('skilledin_remember_me');
    setUser(null);
    setUserProfile(null);
    setCurrentPage('login');
    window.history.pushState({ page: 'login' }, '', '#login');
  };

  const handleReplaySplash = () => {
    setCurrentPage('splash');
    window.history.pushState({ page: 'splash' }, '', '#splash');
  };

  return (
    <>
      {/* Light Blue Ambient Lighting */}
      <div className="ambient-background">
        <div className="ambient-blob blob-1"></div>
        <div className="ambient-blob blob-2"></div>
        <div className="ambient-blob blob-3"></div>
      </div>

      <div className={`app-container ${currentPage === 'dashboard' ? 'dashboard-view' : ''}`}>
        {currentPage === 'splash' && (
          <SplashScreen onFinish={handleSplashFinish} />
        )}

        {currentPage === 'login' && (
          <LoginPage
            onNavigateToSignup={handleNavigateToSignup}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {currentPage === 'signup' && (
          <SignupPage
            onNavigateToLogin={handleNavigateToLogin}
            onSignupSuccess={() => {
              setCurrentPage('login');
              window.history.pushState({ page: 'login' }, '', '#login');
            }}
          />
        )}

        {currentPage === 'dashboard' && (
          userProfile?.role === 'recruiter' ? (
            <RecruiterMain
              user={user}
              userProfile={userProfile}
              onLogout={handleLogout}
              onReplaySplash={handleReplaySplash}
            />
          ) : (
            <JobseekerMain
              user={user}
              userProfile={userProfile}
              onLogout={handleLogout}
              onReplaySplash={handleReplaySplash}
            />
          )
        )}
      </div>
    </>
  );
}

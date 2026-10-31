import React, { useState, useEffect } from 'react';
import SplashScreen from './splash_screen';
import LoginPage from './login_page';
import SignupPage from './signup_page';
import JobseekerMain from './jobseeker_main';
import RecruiterMain from './recruiter_main';
import { auth, db, onAuthStateChanged, signOut, doc, getDoc, deleteDoc, deleteUser } from './firebase';
import { clearDeletedUserData } from './utils/userCleanup';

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
        
        // Navigate to main role dashboard if splash is done
        if (currentPage !== 'splash') {
          setCurrentPage('dashboard');
          window.history.replaceState({ page: 'dashboard', view: 'main' }, '', '#dashboard');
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
      const activeUser = user || auth.currentUser;
      if (activeUser) {
        setCurrentPage('dashboard');
        if (!event.state || event.state.page === 'login' || event.state.page === 'signup') {
          window.history.replaceState({ page: 'dashboard', view: 'main' }, '', '#dashboard');
        }
        return;
      }

      if (event.state && event.state.page && ['splash', 'login', 'signup', 'dashboard'].includes(event.state.page)) {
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
  }, [user]);

  // When Splash Screen finishes after 3 seconds
  const handleSplashFinish = () => {
    const activeUser = user || auth.currentUser;
    if (activeUser) {
      if (!user) setUser(activeUser);
      setCurrentPage('dashboard');
      window.history.replaceState({ page: 'dashboard', view: 'main' }, '', '#dashboard');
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
    window.history.replaceState({ page: 'dashboard', view: 'main' }, '', '#dashboard');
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
    window.history.replaceState({ page: 'login' }, '', '#login');
  };

  const handleDeleteAccount = async () => {
    const activeUser = user || auth.currentUser;
    if (!activeUser) return;
    const uid = activeUser.uid;
    const email = activeUser.email;

    try {
      try {
        await deleteDoc(doc(db, 'jobseekers', uid));
      } catch (e) {}
      try {
        await deleteDoc(doc(db, 'recruiters', uid));
      } catch (e) {}

      clearDeletedUserData(uid, email);

      try {
        await deleteUser(activeUser);
      } catch (e) {
        console.warn('Firebase user delete note:', e);
        try {
          await signOut(auth);
        } catch (sErr) {}
      }
    } catch (err) {
      console.warn('Delete account error:', err);
      clearDeletedUserData(uid, email);
    }

    localStorage.removeItem('skilledin_remember_me');
    setUser(null);
    setUserProfile(null);
    setCurrentPage('signup');
    window.history.replaceState({ page: 'signup' }, '', '#signup');
  };

  const handleReplaySplash = () => {
    setCurrentPage('splash');
    window.history.pushState({ page: 'splash' }, '', '#splash');
  };

  const activeUser = user || auth.currentUser;

  return (
    <>
      {/* Light Blue Ambient Lighting */}
      <div className="ambient-background">
        <div className="ambient-blob blob-1"></div>
        <div className="ambient-blob blob-2"></div>
        <div className="ambient-blob blob-3"></div>
      </div>

      <div className={`app-container ${currentPage === 'dashboard' || activeUser ? 'dashboard-view' : ''}`}>
        {currentPage === 'splash' && (
          <SplashScreen onFinish={handleSplashFinish} />
        )}

        {currentPage !== 'splash' && activeUser && (
          userProfile?.role === 'recruiter' ? (
            <RecruiterMain
              user={activeUser}
              userProfile={userProfile}
              onLogout={handleLogout}
              onDeleteAccount={handleDeleteAccount}
              onReplaySplash={handleReplaySplash}
            />
          ) : (
            <JobseekerMain
              user={activeUser}
              userProfile={userProfile}
              onLogout={handleLogout}
              onDeleteAccount={handleDeleteAccount}
              onReplaySplash={handleReplaySplash}
            />
          )
        )}

        {currentPage !== 'splash' && !activeUser && currentPage === 'signup' && (
          <SignupPage
            onNavigateToLogin={handleNavigateToLogin}
            onSignupSuccess={(profileData) => {
              // Google sign-up completes with a live Firebase user already authenticated
              const currentUser = auth.currentUser;
              if (currentUser) {
                setUser(currentUser);
                if (profileData) setUserProfile(profileData);
                setCurrentPage('dashboard');
                window.history.replaceState({ page: 'dashboard', view: 'main' }, '', '#dashboard');
              } else {
                setCurrentPage('login');
                window.history.pushState({ page: 'login' }, '', '#login');
              }
            }}
          />
        )}

        {currentPage !== 'splash' && !activeUser && currentPage !== 'signup' && (
          <LoginPage
            onNavigateToSignup={handleNavigateToSignup}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </div>
    </>
  );
}

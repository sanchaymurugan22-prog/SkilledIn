import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function SplashScreen({ onFinish }) {
  const [timeLeft, setTimeLeft] = useState(3);

  useEffect(() => {
    // Timer countdown
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    // Transition to login page after 3 seconds
    const timer = setTimeout(() => {
      if (onFinish) {
        onFinish();
      }
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [onFinish]);

  return (
    <div className="splash-container">
      {/* Centered App Logo using logo.jpeg */}
      <div className="logo-wrapper">
        <div className="logo-halo"></div>
        <img 
          src="/logo.jpeg" 
          alt="SkilledIn Logo" 
          className="splash-logo-img" 
          onError={(e) => {
            // Fallback if logo.jpeg fails
            e.target.src = '/logo.png';
          }}
        />
      </div>

      {/* Big Name in Dark Blue */}
      <h1 className="app-title-dark-blue">
        SkilledIn
      </h1>

      {/* Tagline "Where AI meets Talent" */}
      <p className="tagline-text">
        <Sparkles className="w-5 h-5" size={20} />
        Where AI meets Talent
        <Sparkles className="w-5 h-5" size={20} />
      </p>

      {/* 3-Second Progress Bar */}
      <div className="splash-progress-bar-container">
        <div className="splash-progress-bar-fill"></div>
      </div>

      <p className="splash-timer-badge">
        Loading AI Engine... ({timeLeft}s)
      </p>
    </div>
  );
}

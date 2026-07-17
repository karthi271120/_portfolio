/**
 * LoadingScreen.jsx
 * Displays an animated loading screen on first visit,
 * then fades out after ~2 seconds. Also renders the ScrollToTop button.
 */

import { useState, useEffect } from 'react';
import '../styles/LoadingScreen.css';

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  // Hide loading screen after delay
  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  // Show scroll-to-top after user scrolls down
  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Loading overlay */}
      <div className={`loading-screen${hidden ? ' hidden' : ''}`} aria-hidden={hidden}>
        <div className="loading-logo">&lt;K /&gt;</div>
        <div className="loading-spinner" role="status" aria-label="Loading" />
        <div className="loading-progress-wrap">
          <div className="loading-progress-bar" />
        </div>
        <p className="loading-text">Initializing portfolio...</p>
      </div>

      {/* Scroll-to-top FAB */}
      <button
        className={`scroll-to-top${showScroll ? ' visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        id="scroll-to-top-btn"
        title="Back to top"
      >
        <i className="fa-solid fa-chevron-up" aria-hidden="true" />
      </button>
    </>
  );
}

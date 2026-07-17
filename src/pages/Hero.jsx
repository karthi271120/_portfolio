/**
 * Hero.jsx
 * Landing section with animated name, typewriter title,
 * rotating profile ring, floating skill badges, and CTA buttons.
 */

import { useEffect, useState } from 'react';
import '../styles/Hero.css';

/** Titles that cycle in a typewriter effect */
const TITLES = [
  'Python Full Stack Developer',
  'Django & REST API Engineer',
  'React Frontend Developer',
  'Database Designer',
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  /* ---------- Typewriter effect ---------- */
  useEffect(() => {
    const current = TITLES[titleIndex];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      // Typing
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      // Pause before deleting
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      // Deleting
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      // Move to next title
      setDeleting(false);
      setTitleIndex((i) => (i + 1) % TITLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, titleIndex]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home" aria-label="Hero">
      {/* Background orbs */}
      <div className="hero-bg-orb hero-bg-orb-1" aria-hidden="true" />
      <div className="hero-bg-orb hero-bg-orb-2" aria-hidden="true" />
      <div className="hero-bg-orb hero-bg-orb-3" aria-hidden="true" />

      <div className="container">
        <div className="hero-inner">
          {/* ---- Left: Content ---- */}
          <div className="hero-content">
            {/* Online indicator */}
            <div className="hero-greeting">
              <span className="hero-greeting-dot" aria-hidden="true" />
              Available for opportunities
            </div>

            {/* Name */}
            <h1 className="hero-name">
              Hi, I'm Karthika
            </h1>

            {/* Typewriter title */}
            <p className="hero-title" aria-label={`Role: ${TITLES[titleIndex]}`}>
              <span className="hero-title-highlight">{displayed}</span>
              <span className="cursor" aria-hidden="true" />
            </p>

            {/* Description */}
            <p className="hero-description">
              A passionate Python Full Stack Developer with hands-on experience in building
              scalable web applications. Skilled in Django, REST APIs, and React — crafting
              seamless experiences from database to UI.
            </p>

            {/* CTA Buttons */}
            <div className="hero-buttons">
              <button
                className="btn btn-primary"
                onClick={() => scrollTo('projects')}
                id="hero-view-projects"
              >
                <i className="fa-solid fa-folder-open" aria-hidden="true" />
                View Projects
              </button>
              <a
                className="btn btn-outline"
                href="/resume.pdf"
                download="Karthikauthamakumar_Resume.pdf"
                id="hero-download-resume"
              >
                <i className="fa-solid fa-download" aria-hidden="true" />
                Download Resume
              </a>
              <button
                className="btn btn-ghost"
                onClick={() => scrollTo('contact')}
                id="hero-contact-me"
              >
                <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                Contact Me
              </button>
            </div>
          </div>

          {/* ---- Right: Profile image ---- */}
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              {/* Rotating gradient border */}
              <div className="hero-image-ring" aria-hidden="true" />

              <div className="hero-image" role="img" aria-label="Karthika profile photo">
                <img src="/profile.jpg" alt="Karthika" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              {/* Floating badge 1 — Python */}
              <div className="hero-badge hero-badge-1" aria-hidden="true">
                <span className="hero-badge-icon">🐍</span>
                Python Dev
              </div>

              {/* Floating badge 2 — React */}
              <div className="hero-badge hero-badge-2" aria-hidden="true">
                <span className="hero-badge-icon">⚛️</span>
                React.js
              </div>

              {/* Floating badge 3 — Django */}
              <div className="hero-badge hero-badge-3" aria-hidden="true">
                <span className="hero-badge-icon">🦄</span>
                Django
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hero-scroll"
        onClick={() => scrollTo('about')}
        role="button"
        tabIndex={0}
        aria-label="Scroll to about section"
        onKeyDown={(e) => e.key === 'Enter' && scrollTo('about')}
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
}

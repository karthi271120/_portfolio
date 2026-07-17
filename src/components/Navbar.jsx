/**
 * Navbar.jsx
 * Sticky navigation with active section highlighting, glass effect on scroll,
 * and a slide-in mobile menu.
 */

import { useState, useEffect } from 'react';
import '../styles/Navbar.css';

// Navigation items — label + section ID
const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certificates', id: 'certificates' },
  { label: 'Resume', id: 'resume' },
  { label: 'Contact', id: 'contact' },
];

/**
 * Scrolls the page to the section with the given ID.
 */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Glass effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Determine which section is currently visible
      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 80) };
      });

      const closest = offsets.reduce((acc, curr) =>
        curr.top < acc.top ? curr : acc
      );
      setActive(closest.id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (id) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="navbar-inner">
          {/* Logo */}
          <span
            className="navbar-logo"
            onClick={() => handleNavClick('home')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleNavClick('home')}
          >
            &lt;Karthika /&gt;
          </span>

          {/* Desktop links */}
          <ul className="navbar-links" role="menubar">
            {NAV_ITEMS.map(({ label, id }) => (
              <li key={id} role="none">
                <button
                  className={`nav-link${active === id ? ' active' : ''}`}
                  onClick={() => handleNavClick(id)}
                  role="menuitem"
                  aria-current={active === id ? 'page' : undefined}
                  id={`nav-${id}`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button
            className={`navbar-hamburger${mobileOpen ? ' open' : ''}`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            id="hamburger-btn"
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`mobile-menu${mobileOpen ? ' open' : ''}`}
        aria-hidden={!mobileOpen}
        role="dialog"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map(({ label, id }) => (
          <button
            key={id}
            className={`mobile-nav-link${active === id ? ' active' : ''}`}
            onClick={() => handleNavClick(id)}
            id={`mobile-nav-${id}`}
          >
            {label}
          </button>
        ))}
      </div>
    </>
  );
}

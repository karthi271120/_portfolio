/**
 * Footer.jsx
 * Site footer with logo, tagline, social links, navigation shortcuts,
 * and copyright.
 */

import '../styles/Footer.css';

const SOCIAL_LINKS = [
  { id: 'footer-github', icon: 'fa-brands fa-github', href: 'https://github.com/karthi271120', label: 'GitHub' },
  { id: 'footer-linkedin', icon: 'fa-brands fa-linkedin', href: 'https://www.linkedin.com/in/karthika-u23', label: 'LinkedIn' },
  { id: 'footer-twitter', icon: 'fa-brands fa-x-twitter', href: '#', label: 'Twitter' },
  { id: 'footer-instagram', icon: 'fa-brands fa-instagram', href: '#', label: 'Instagram' },
];

const NAV_SHORTCUTS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-inner">
          {/* Logo */}
          <div className="footer-logo">&lt;Karthika /&gt;</div>
          <p className="footer-tagline">Python Full Stack Developer · Building with passion</p>

          {/* Social icons */}
          <div className="footer-socials">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                id={s.id}
                className="footer-social-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
              >
                <i className={s.icon} aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="footer-divider" aria-hidden="true" />

          {/* Bottom row */}
          <div className="footer-bottom">
            <p className="footer-copyright">
              © {year} <span>Karthika</span>. Crafted with{' '}
              <span className="footer-heart" aria-label="love">❤️</span> using React + Vite
            </p>

            <nav className="footer-nav-links" aria-label="Footer navigation">
              {NAV_SHORTCUTS.map(({ label, id }) => (
                <button
                  key={id}
                  className="footer-nav-link"
                  onClick={() => scrollTo(id)}
                  id={`footer-nav-${id}`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

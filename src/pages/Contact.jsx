/**
 * Contact.jsx
 * Display-only contact section with email, phone, GitHub, LinkedIn
 * and location. No form — just a rich info layout.
 */

import '../styles/Contact.css';

const CONTACT_ITEMS = [
  {
    id: 'email',
    icon: 'fa-solid fa-envelope',
    label: 'Email Address',
    value: 'karthikakumar2026@gmail.com',
    href: 'mailto:karthikakumar2026@gmail.com',
  },
  {
    id: 'phone',
    icon: 'fa-solid fa-phone',
    label: 'Phone Number',
    value: '+91 88075 48247',
    href: 'tel:+918807548247',
  },
  {
    id: 'github',
    icon: 'fa-brands fa-github',
    label: 'GitHub Profile',
    value: 'github.com/karthi271120',
    href: 'https://github.com/karthi271120',
  },
  {
    id: 'linkedin',
    icon: 'fa-brands fa-linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/karthika-u23',
    href: 'https://www.linkedin.com/in/karthika-u23',
  },
];

const SOCIAL_LINKS = [
  {
    id: 'social-github',
    icon: 'fa-brands fa-github',
    label: 'GitHub',
    href: 'https://github.com/karthi271120',
    color: '#e5e7eb',
  },
  {
    id: 'social-linkedin',
    icon: 'fa-brands fa-linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/karthika-u23',
    color: '#0077b5',
  },
  {
    id: 'social-twitter',
    icon: 'fa-brands fa-x-twitter',
    label: 'Twitter / X',
    href: '#',
    color: '#1da1f2',
  },
  {
    id: 'social-instagram',
    icon: 'fa-brands fa-instagram',
    label: 'Instagram',
    href: '#',
    color: '#e1306c',
  },
];

export default function Contact() {
  return (
    <section className="section" id="contact" aria-label="Contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            I'm open to opportunities, collaborations, and conversations. Let's connect!
          </p>
          <div className="section-line" aria-hidden="true" />
        </div>

        <div className="contact-grid">
          {/* ---- Left: Contact info ---- */}
          <div className="contact-intro">
            <p className="contact-intro-text">
              Whether you're a <strong>recruiter</strong>, a fellow developer, or someone with
              an exciting project idea — I'd love to hear from you. Feel free to reach out
              through any of the channels below. I'm always open to new{' '}
              <strong>opportunities</strong> and <strong>collaborations</strong>.
            </p>

            <div className="contact-items">
              {CONTACT_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="contact-item"
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  id={`contact-${item.id}`}
                  aria-label={`${item.label}: ${item.value}`}
                >
                  <div className="contact-item-icon">
                    <i className={item.icon} aria-hidden="true" />
                  </div>
                  <div className="contact-item-content">
                    <p className="contact-item-label">{item.label}</p>
                    <p className="contact-item-value">{item.value}</p>
                  </div>
                  <i className="fa-solid fa-chevron-right contact-item-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* ---- Right: Socials + Location ---- */}
          <div className="contact-right">
            <p className="social-title">Find Me On</p>
            <div className="social-links-grid">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  className="social-link-card"
                  target="_blank"
                  rel="noopener noreferrer"
                  id={s.id}
                  aria-label={s.label}
                  style={{ '--social-color': s.color }}
                >
                  <i className={s.icon} aria-hidden="true" />
                  {s.label}
                </a>
              ))}
            </div>

            {/* Location */}
            <div className="location-card glass-card">
              <div className="location-icon-wrap">
                📍
              </div>
              <div>
                <p className="location-text-label">Based In</p>
                <p className="location-text-value">Chennai, Tamil Nadu</p>
                <p className="location-text-country">India 🇮🇳</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

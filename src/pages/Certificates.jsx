/**
 * Certificates.jsx
 * Displays professional certificates with gradient placeholders,
 * verified badges, organization info, and scroll-reveal animation.
 */

import { useEffect, useRef } from 'react';
import '../styles/Certificates.css';

const CERTIFICATES = [
  {
    id: 'fullstack',
    org: 'Credo Systemz',
    title: 'Python Full Stack Development',
    description:
      'Comprehensive full-stack training covering Python, Django, REST APIs, ' +
      'MySQL, React.js, HTML, CSS, Bootstrap, JavaScript, Git & GitHub.',
    date: '2025',
    color: '#6366f1',
    emoji: '🐍',
    verified: true,
  },
  {
    id: 'sql',
    org: 'Infosys Springboard',
    title: 'SQL Certification',
    description:
      'Certified in Structured Query Language — covering database design, ' +
      'complex queries, joins, subqueries, indexing, and database optimization.',
    date: '2025',
    color: '#f59e0b',
    emoji: '🗄️',
    verified: true,
  },
  {
    id: 'bca',
    org: 'The Madura College, Madurai',
    title: 'Bachelor of Computer Applications (BCA)',
    description:
      'Formal degree covering computer science fundamentals, programming, databases, ' +
      'networking, software engineering, and project development. CGPA: 7.5',
    date: '2022 – 2025',
    color: '#10b981',
    emoji: '🎓',
    verified: true,
  },
  {
    id: 'django',
    org: 'Credo Systemz',
    title: 'Django Framework Proficiency',
    description:
      'Hands-on training in Django ORM, class-based views, authentication, ' +
      'REST framework, admin panel, and deployment workflows.',
    date: '2025',
    color: '#a855f7',
    emoji: '🦄',
    verified: true,
  },
];

export default function Certificates() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        }),
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="certificates" aria-label="Certificates">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Certificates</h2>
          <p className="section-subtitle">
            Credentials and certifications that validate my technical expertise.
          </p>
          <div className="section-line" aria-hidden="true" />
        </div>

        <div className="certificates-grid">
          {CERTIFICATES.map((cert, i) => (
            <article
              key={cert.id}
              className="cert-card"
              ref={(el) => (cardRefs.current[i] = el)}
              style={{ transitionDelay: `${i * 0.1}s` }}
              aria-label={cert.title}
            >
              {/* Gradient image placeholder */}
              <div className="cert-image-wrap">
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: `linear-gradient(135deg, ${cert.color}22, ${cert.color}55)`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    fontSize: '3.5rem',
                  }}
                  role="img"
                  aria-label={`${cert.title} certificate`}
                >
                  <span>{cert.emoji}</span>
                  <i
                    className="fa-solid fa-certificate"
                    style={{ fontSize: '1.5rem', color: `${cert.color}aa` }}
                    aria-hidden="true"
                  />
                </div>

                {cert.verified && (
                  <div className="cert-verified" aria-label="Verified certificate">
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    Verified
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="cert-body">
                <div className="cert-org-row">
                  <span className="cert-org-dot" aria-hidden="true" />
                  <span className="cert-org">{cert.org}</span>
                </div>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-description">{cert.description}</p>
                <div className="cert-date">
                  <i className="fa-regular fa-calendar" aria-hidden="true" />
                  {cert.date}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

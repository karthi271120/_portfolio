/**
 * About.jsx
 * Professional introduction, education, certifications,
 * career objective, and quick stats.
 */

import '../styles/About.css';

const HIGHLIGHTS = [
  { icon: '💼', number: '2+', label: 'Projects Built' },
  { icon: '🎓', number: 'BCA', label: 'Degree' },
  { icon: '📜', number: '3+', label: 'Certificates' },
  { icon: '⚡', number: '100%', label: 'Dedication' },
];

export default function About() {
  return (
    <section className="section" id="about" aria-label="About me">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A brief introduction to who I am, what I've studied, and where I'm headed.
          </p>
          <div className="section-line" aria-hidden="true" />
        </div>

        <div className="about-grid">
          {/* ---- Left: Intro & Highlights ---- */}
          <div className="about-content">
            <p className="about-intro">
              Hey there! I'm <strong>Karthika</strong>, a passionate <strong>Python Full Stack Developer</strong>{' '}
              from India. I graduated with a <strong>Bachelor of Computer Applications (BCA)</strong>{' '}
              and complemented it with a comprehensive <strong>Python Full Stack Development course</strong>,
              building a strong foundation in both frontend and backend technologies.
            </p>
            <p className="about-intro">
              I love turning ideas into reality through clean, efficient code. Whether it's designing
              a REST API with Django or crafting interactive UIs with React, I bring{' '}
              <strong>attention to detail</strong> and <strong>best practices</strong> to every project.
            </p>

            {/* Quick stats */}
            <div className="about-highlights">
              {HIGHLIGHTS.map((h) => (
                <div className="highlight-card glass-card" key={h.label}>
                  <span className="highlight-icon">{h.icon}</span>
                  <span className="highlight-number">{h.number}</span>
                  <span className="highlight-label">{h.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ---- Right: Cards ---- */}
          <div className="about-info">
            {/* Education */}
            <div className="info-card">
              <div className="info-card-header">
                <div className="info-card-icon">
                  <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                </div>
                <div>
                  <p className="info-card-title">Bachelor of Computer Applications (BCA)</p>
                  <p className="info-card-subtitle">The Madura College, Madurai</p>
                </div>
              </div>
              <p className="info-card-body">
                Gained a solid foundation in Computer Science, programming, databases,
                and software engineering principles.
                <span>📅 2022 – 2025 &nbsp;|&nbsp; CGPA: 7.5</span>
              </p>
            </div>

            {/* Python Course */}
            <div className="info-card">
              <div className="info-card-header">
                <div className="info-card-icon">
                  <i className="fa-solid fa-code" aria-hidden="true" />
                </div>
                <div>
                  <p className="info-card-title">Python Full Stack Development</p>
                  <p className="info-card-subtitle">Credo Systemz — Certified</p>
                </div>
              </div>
              <p className="info-card-body">
                Completed an intensive full-stack course covering Python, Django, REST APIs,
                MySQL, React, HTML/CSS/Bootstrap, and Git workflow.
                <span>✅ Certificate Earned &nbsp;|&nbsp; 2025</span>
              </p>
            </div>

            {/* Passion */}
            <div className="info-card">
              <div className="info-card-header">
                <div className="info-card-icon">
                  <i className="fa-solid fa-heart" aria-hidden="true" />
                </div>
                <div>
                  <p className="info-card-title">Passion for Web Development</p>
                  <p className="info-card-subtitle">Full Stack Enthusiast</p>
                </div>
              </div>
              <p className="info-card-body">
                Constantly learning new frameworks, design patterns, and best practices.
                Passionate about building products that are both functional and delightful.
              </p>
            </div>

            {/* Career Objective */}
            <div className="objective-card">
              <p className="objective-label">🎯 Career Objective</p>
              <p className="objective-text">
                "To leverage my Python Full Stack skills in a dynamic organization where I can
                contribute meaningfully, grow professionally, and build impactful web applications
                that solve real-world problems."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

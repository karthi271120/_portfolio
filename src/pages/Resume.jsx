/**
 * Resume.jsx
 * Resume download section with animated icon, description,
 * download button, and a highlights grid.
 */

import '../styles/Resume.css';

const HIGHLIGHTS = [
  { icon: '💼', label: 'Experience', value: 'Fresher / Entry Level' },
  { icon: '🐍', label: 'Core Skill', value: 'Python Full Stack' },
  { icon: '🎓', label: 'Education', value: 'BCA Graduate' },
];

export default function Resume() {
  return (
    <section className="section" id="resume" aria-label="Resume">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Resume</h2>
          <p className="section-subtitle">
            Download my latest resume to learn more about my skills and experience.
          </p>
          <div className="section-line" aria-hidden="true" />
        </div>

        <div className="resume-content">
          {/* Main download box */}
          <div className="resume-download-box glass-card">
            <i className="fa-solid fa-file-pdf resume-icon" aria-hidden="true" />
            <h3 className="resume-title">Karthika — Developer Resume</h3>
            <p className="resume-description">
              My resume highlights my Python Full Stack expertise, project experience,
              technical skills, education, and certifications. Ready for download in PDF format.
            </p>
            <a
              href="/resume.pdf"
              download="Karthikauthamakumar_Resume.pdf"
              className="btn btn-primary resume-btn"
              id="resume-download-btn"
              aria-label="Download Karthika's resume as PDF"
            >
              <i className="fa-solid fa-download" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </div>

          {/* Quick highlights */}
          <div className="resume-highlights">
            {HIGHLIGHTS.map((h) => (
              <div className="resume-highlight-item" key={h.label}>
                <span className="resume-highlight-icon">{h.icon}</span>
                <p className="resume-highlight-label">{h.label}</p>
                <p className="resume-highlight-value">{h.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

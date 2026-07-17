/**
 * Skills.jsx
 * Displays categorized skill cards and proficiency progress bars.
 * Cards animate in when they enter the viewport (IntersectionObserver).
 */

import { useEffect, useRef } from 'react';
import '../styles/Skills.css';

/* ---- Data ---- */
const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: 'fa-solid fa-desktop',
    skills: [
      { name: 'HTML5', emoji: '🌐' },
      { name: 'CSS3', emoji: '🎨' },
      { name: 'Bootstrap', emoji: '🅱' },
      { name: 'JavaScript', emoji: '⚡' },
      { name: 'React.js', emoji: '⚛️' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: 'fa-solid fa-server',
    skills: [
      { name: 'Python', emoji: '🐍' },
      { name: 'Django', emoji: '🦄' },
      { name: 'REST API', emoji: '🔌' },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    icon: 'fa-solid fa-database',
    skills: [
      { name: 'MySQL', emoji: '🐬' },
      { name: 'SQLite', emoji: '📦' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools & DevOps',
    icon: 'fa-solid fa-screwdriver-wrench',
    skills: [
      { name: 'Git', emoji: '🌿' },
      { name: 'GitHub', emoji: '🐙' },
      { name: 'VS Code', emoji: '💙' },
      { name: 'Postman', emoji: '📮' },
    ],
  },
];

const PROGRESS_SKILLS = [
  { name: 'Python', percent: 85 },
  { name: 'Django', percent: 80 },
  { name: 'React.js', percent: 75 },
  { name: 'JavaScript', percent: 78 },
  { name: 'HTML & CSS', percent: 90 },
  { name: 'MySQL', percent: 75 },
  { name: 'Git & GitHub', percent: 80 },
  { name: 'REST API', percent: 78 },
];

export default function Skills() {
  const categoryRefs = useRef([]);
  const progressRefs = useRef([]);

  /* Animate categories into view */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    categoryRefs.current.forEach((el) => el && observer.observe(el));
    progressRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="skills" aria-label="Skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            The tools and technologies I work with to build modern web applications.
          </p>
          <div className="section-line" aria-hidden="true" />
        </div>

        {/* Category Groups */}
        <div className="skills-categories">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div
              key={cat.id}
              className="skill-category"
              ref={(el) => (categoryRefs.current[i] = el)}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="skill-category-header">
                <div className="skill-category-icon">
                  <i className={cat.icon} aria-hidden="true" />
                </div>
                <span className="skill-category-name">{cat.name}</span>
                <span className="skill-category-count">{cat.skills.length} skills</span>
              </div>

              <div className="skill-cards-grid">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-card"
                    role="listitem"
                    aria-label={skill.name}
                  >
                    <span className="skill-card-emoji" aria-hidden="true">{skill.emoji}</span>
                    <span className="skill-card-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency Progress Bars */}
        <div className="skills-progress-section">
          <h3 className="skills-progress-title">Proficiency Overview</h3>
          <div className="skills-progress-grid">
            {PROGRESS_SKILLS.map((skill, i) => (
              <div
                key={skill.name}
                className="progress-item"
                ref={(el) => (progressRefs.current[i] = el)}
                style={{
                  '--progress-value': `${skill.percent}%`,
                  transitionDelay: `${i * 0.08}s`,
                }}
              >
                <div className="progress-header">
                  <span className="progress-name">{skill.name}</span>
                  <span className="progress-percent">{skill.percent}%</span>
                </div>
                <div className="progress-bar-bg" role="progressbar" aria-valuenow={skill.percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${skill.name} proficiency`}>
                  <div className="progress-bar-fill" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

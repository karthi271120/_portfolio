/**
 * Projects.jsx
 * Showcase of portfolio projects with image, description,
 * tech stack tags, GitHub link, and Live Demo link.
 * Cards animate in on scroll using IntersectionObserver.
 */

import { useEffect, useRef } from 'react';
import '../styles/Projects.css';

/* ---- Project Data ---- */
const PROJECTS = [
  {
    id: 'laundry',
    number: '01',
    name: 'Laundry Management System',
    description:
      'A full-stack web application for managing laundry services efficiently. ' +
      'Customers can place orders, track status, and make payments. Admin panel ' +
      'manages services, pricing, orders, and delivery schedules with a clean dashboard.',
    tech: ['Python', 'Django', 'MySQL', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    github: '#',
    demo: '#',
    featured: true,
    color: '#6366f1',
    emoji: '👕',
  },
  {
    id: 'adoption',
    number: '02',
    name: 'Street Dog Adoption System',
    description:
      'A compassionate web platform connecting stray dogs with loving homes. ' +
      'NGOs and individuals can list dogs available for adoption, while potential ' +
      'adopters browse profiles, submit requests, and communicate with rescuers.',
    tech: ['Python', 'Django', 'SQLite', 'REST API', 'React', 'Bootstrap'],
    github: '#',
    demo: '#',
    featured: false,
    color: '#a855f7',
    emoji: '🐶',
  },
];

export default function Projects() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        }),
      { threshold: 0.12 }
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="projects" aria-label="Projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Real-world applications built from scratch using Python, Django, React, and more.
          </p>
          <div className="section-line" aria-hidden="true" />
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <article
              key={project.id}
              className="project-card"
              ref={(el) => (cardRefs.current[i] = el)}
              style={{ transitionDelay: `${i * 0.15}s` }}
              aria-label={project.name}
            >
              {/* Image / Thumbnail */}
              <div className="project-image-wrap">
                {/* Gradient placeholder image */}
                <div
                  className="project-image"
                  style={{
                    width: '100%',
                    height: '100%',
                    background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '5rem',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                  role="img"
                  aria-label={project.name}
                >
                  <span>{project.emoji}</span>
                  <span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
                    {project.name}
                  </span>
                </div>
                <div className="project-image-overlay" aria-hidden="true" />

                {/* Badges */}
                <span className="project-number" aria-hidden="true">{project.number}</span>
                {project.featured && (
                  <span className="project-featured-badge">⭐ Featured</span>
                )}
              </div>

              {/* Body */}
              <div className="project-body">
                <h3 className="project-name">{project.name}</h3>
                <p className="project-description">{project.description}</p>

                {/* Tech stack */}
                <div className="project-tech-stack" aria-label="Technologies used">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>

                {/* Actions */}
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-outline"
                    id={`project-github-${project.id}`}
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <i className="fa-brands fa-github" aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-primary"
                    id={`project-demo-${project.id}`}
                    aria-label={`View live demo of ${project.name}`}
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

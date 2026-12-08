import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { CASE_STUDIES } from '../data/portfolioData';

export default function WorkSection({ onSelectProject }) {
  return (
    <section className="section-block" id="work" aria-labelledby="work-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Selected Work"
          id="work-heading"
          title="Product & software projects"
          subtitle="Case studies detailing my design and engineering work on Miora and MindStride."
        />

        <div className="work-list">
          {CASE_STUDIES.map((project) => (
            <article
              key={project.id}
              className="project-card"
              aria-labelledby={`project-${project.id}`}
            >
              <div>
                <div className="project-badges">
                  <span className="badge-pill">{project.category}</span>
                  <span className="badge-pill badge-pill--status">{project.status}</span>
                </div>

                <h3 className="project-title" id={`project-${project.id}`}>
                  {project.title}
                </h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-summary">{project.summary}</p>

                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', margin: '0 0 0.9rem' }}>
                  <strong style={{ color: 'var(--ink-primary)' }}>Role:</strong> {project.role}
                </p>

                <div className="project-highlights-panel">
                  <h4>Key Highlights</h4>
                  <ul>
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="project-tech-row">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onSelectProject(project)}
                >
                  <span>Read case study</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

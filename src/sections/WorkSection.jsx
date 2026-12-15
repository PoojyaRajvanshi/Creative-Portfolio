import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ScaledStitchFrame from '../components/ScaledStitchFrame';
import { CASE_STUDIES } from '../data/portfolioData';

export default function WorkSection({ onNavigate }) {
  const miora = CASE_STUDIES[0];

  const handleOpenCaseStudy = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="section-block" id="work" aria-labelledby="work-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Selected Work"
          id="work-heading"
          title="Featured UX/UI case study"
          subtitle="A deep-dive into product research, information architecture, visual identity, and AI-assisted prototyping."
        />

        {miora && (
          <article
            className="project-card project-card--featured"
            aria-labelledby={`project-${miora.id}`}
          >
            <div className="project-featured-content">
              <div>
                <div className="project-badges">
                  <span className="badge-pill badge-pill--status">{miora.status}</span>
                  <span className="badge-pill">{miora.category}</span>
                </div>

                <h3 className="project-title" id={`project-${miora.id}`}>
                  {miora.title}
                </h3>
                <p className="project-subtitle">“{miora.subtitle}”</p>
                <p className="project-summary">{miora.summary}</p>

                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', margin: '0 0 0.9rem' }}>
                  <strong style={{ color: 'var(--ink-primary)' }}>Role:</strong> {miora.role}
                </p>

                <div className="project-highlights-panel">
                  <h4>Case Study Highlights</h4>
                  <ul>
                    {miora.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="project-tech-row">
                  {miora.technologies.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={miora.slug}
                  className="btn-primary"
                  onClick={(e) => handleOpenCaseStudy(e, miora.slug)}
                >
                  <span>View Case Study</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <a
              href={miora.slug}
              className="project-featured-preview"
              onClick={(e) => handleOpenCaseStudy(e, miora.slug)}
              aria-label="Open Miora UX/UI Case Study"
            >
              <div className="project-preview-chrome" aria-hidden="true">
                <span />
                <span />
                <span />
                <span className="project-preview-url">/work/miora</span>
              </div>
              <div className="project-preview-viewport">
                <ScaledStitchFrame
                  src={miora.previewFrameSrc}
                  title="Miora Landing Page UI preview"
                />
              </div>
            </a>
          </article>
        )}
      </div>
    </section>
  );
}

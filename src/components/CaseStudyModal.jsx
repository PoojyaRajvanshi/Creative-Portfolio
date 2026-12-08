import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close case study details"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="project-badges" style={{ marginBottom: '0.75rem' }}>
          <span className="badge-pill">{project.category}</span>
          <span className="badge-pill badge-pill--status">{project.status}</span>
        </div>

        <h3
          id="case-study-modal-title"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
            fontWeight: 600,
            margin: '0 0 0.35rem',
          }}
        >
          {project.title} — {project.subtitle}
        </h3>

        <p style={{ color: 'var(--ink-secondary)', margin: '0 0 1rem' }}>
          <strong>My role:</strong> {project.role}
        </p>

        <div className="project-tech-row">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="case-section-grid">
          <div className="case-detail-box">
            <h4>Problem &amp; Motivation</h4>
            <p>{project.problem}</p>
          </div>
          <div className="case-detail-box">
            <h4>Design &amp; Implementation Process</h4>
            <p>{project.process}</p>
          </div>
          <div className="case-detail-box">
            <h4>Outcome &amp; Current Status</h4>
            <p>{project.outcome}</p>
          </div>
        </div>

        {project.highlights?.length > 0 && (
          <div className="project-highlights-panel" style={{ marginBottom: 0 }}>
            <h4>Key Takeaways &amp; Decisions</h4>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

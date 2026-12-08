import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function LightboxModal({ artwork, onClose }) {
  useEffect(() => {
    if (!artwork) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ maxWidth: '820px' }}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close artwork viewer"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="lightbox-media" style={{ marginTop: '0.5rem' }}>
          <img src={artwork.src} alt={artwork.alt} />
        </div>

        <div>
          <span className="carousel-category">{artwork.categoryLabel}</span>
          <h3
            id="lightbox-title"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.65rem',
              fontWeight: 600,
              margin: '0.2rem 0 0.25rem',
            }}
          >
            {artwork.title}
          </h3>
          <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
            {artwork.medium}
          </p>
        </div>
      </div>
    </div>
  );
}

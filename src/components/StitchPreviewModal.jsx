import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Monitor, Smartphone, X } from 'lucide-react';

export default function StitchPreviewModal({ screens, activeIndex, onSelectIndex, onClose }) {
  const [viewport, setViewport] = useState('desktop');

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < screens.length;
  const activeScreen = isOpen ? screens[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + screens.length) % screens.length);
      }
      if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % screens.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, screens.length, onSelectIndex, onClose]);

  if (!activeScreen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stitch-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="stitch-modal-panel">
        <div className="stitch-modal-header">
          <div>
            <span className="miora-eyebrow">Screen {activeScreen.number} of 08 • Google Stitch Export</span>
            <h3 id="stitch-modal-title" className="stitch-modal-title">
              {activeScreen.title}
            </h3>
          </div>

          <div className="stitch-modal-controls">
            <div className="stitch-viewport-toggle" role="group" aria-label="Preview viewport size">
              <button
                type="button"
                className={`stitch-vp-btn ${viewport === 'desktop' ? 'is-active' : ''}`}
                onClick={() => setViewport('desktop')}
              >
                <Monitor size={14} aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                className={`stitch-vp-btn ${viewport === 'mobile' ? 'is-active' : ''}`}
                onClick={() => setViewport('mobile')}
              >
                <Smartphone size={14} aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            <a
              href={activeScreen.src}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '0.42rem 0.85rem', fontSize: '0.8rem' }}
            >
              <span>Open HTML</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="modal-close"
              style={{ position: 'static', float: 'none' }}
              onClick={onClose}
              aria-label="Close UI screen preview"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="stitch-modal-stage">
          <div className={`stitch-modal-frame-wrap ${viewport === 'mobile' ? 'is-mobile' : ''}`}>
            <iframe
              key={activeScreen.id}
              src={activeScreen.src}
              title={`Miora ${activeScreen.title} UI Screen`}
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          </div>
        </div>

        <div className="stitch-modal-footer">
          <p className="stitch-modal-caption">{activeScreen.purpose}</p>
          <div className="stitch-modal-nav">
            <button
              type="button"
              className="btn-secondary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.84rem' }}
              onClick={() => onSelectIndex((activeIndex - 1 + screens.length) % screens.length)}
            >
              <ChevronLeft size={15} aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              className="btn-secondary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.84rem' }}
              onClick={() => onSelectIndex((activeIndex + 1) % screens.length)}
            >
              <span>Next</span>
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

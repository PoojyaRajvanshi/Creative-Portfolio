import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Pause, Play } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { GALLERY_CATEGORIES, GALLERY_WORKS } from '../data/portfolioData';

export default function GallerySection({ onSelectArtwork }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAutoEnabled, setIsAutoEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const visibleWorks =
    activeCategory === 'all'
      ? GALLERY_WORKS
      : GALLERY_WORKS.filter((item) => item.category === activeCategory);

  const safeIndex = visibleWorks.length > 0 ? currentIndex % visibleWorks.length : 0;
  const currentWork = visibleWorks[safeIndex];

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setCurrentIndex(0);
  };

  const handlePrev = () => {
    if (visibleWorks.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + visibleWorks.length) % visibleWorks.length);
  };

  const handleNext = () => {
    if (visibleWorks.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % visibleWorks.length);
  };

  useEffect(() => {
    if (!isAutoEnabled || isPaused || visibleWorks.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % visibleWorks.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isAutoEnabled, isPaused, visibleWorks.length]);

  if (!currentWork) return null;

  return (
    <section className="section-block" id="gallery" aria-labelledby="gallery-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Creative Works"
          id="gallery-heading"
          title="Artworks, 3D renders & event design"
          subtitle="Use the arrows on either side to browse, or let the showcase scroll automatically. Click any piece for a closer look."
        />

        <div className="gallery-controls-bar">
          <div className="gallery-filters" role="tablist" aria-label="Filter works by category">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="carousel-autoplay-btn"
            onClick={() => setIsAutoEnabled((prev) => !prev)}
            aria-pressed={isAutoEnabled}
          >
            {isAutoEnabled ? (
              <>
                <Pause size={14} aria-hidden="true" />
                <span>Pause scroll</span>
              </>
            ) : (
              <>
                <Play size={14} aria-hidden="true" />
                <span>Auto scroll</span>
              </>
            )}
          </button>
        </div>

        <div
          className="carousel-stage-shell"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <button
            type="button"
            className="carousel-arrow-btn"
            onClick={handlePrev}
            aria-label="Previous artwork"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <article className="carousel-center-frame" aria-live="polite">
            <button
              type="button"
              className="carousel-media-btn"
              onClick={() => onSelectArtwork(currentWork)}
              aria-label={`Open full view of ${currentWork.title}`}
            >
              <div className="carousel-media-inner">
                <img src={currentWork.src} alt={currentWork.alt} />
              </div>
              <span className="carousel-zoom-badge" aria-hidden="true">
                <Expand size={13} />
                <span>Full view</span>
              </span>
            </button>

            <div className="carousel-caption-row">
              <div>
                <span className="carousel-category">{currentWork.categoryLabel}</span>
                <h3 className="carousel-title">{currentWork.title}</h3>
                <p className="carousel-medium">{currentWork.medium}</p>
              </div>
              <span className="carousel-counter">
                {safeIndex + 1} / {visibleWorks.length}
              </span>
            </div>
          </article>

          <button
            type="button"
            className="carousel-arrow-btn"
            onClick={handleNext}
            aria-label="Next artwork"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="carousel-mobile-arrows">
          <button
            type="button"
            className="carousel-arrow-btn"
            onClick={handlePrev}
            aria-label="Previous artwork"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="carousel-arrow-btn"
            onClick={handleNext}
            aria-label="Next artwork"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="carousel-thumbs" aria-label="Jump to artwork">
          {visibleWorks.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`carousel-thumb-btn ${idx === safeIndex ? 'is-active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`View ${item.title}`}
              aria-current={idx === safeIndex ? 'true' : undefined}
            >
              <img src={item.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

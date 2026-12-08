import { ArrowDownRight } from 'lucide-react';
import { SITE_IDENTITY } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-name">
      <div className="container">
        <div className="hero-editorial-grid">
          <figure className="hero-portrait-box" style={{ margin: 0 }}>
            <img
              src={SITE_IDENTITY.heroPortrait.src}
              alt={SITE_IDENTITY.heroPortrait.alt}
              loading="eager"
            />
          </figure>

          <div>
            <span className="hero-kicker">
              {SITE_IDENTITY.location} • Art, Design &amp; Computer Science
            </span>

            <h1 className="hero-name" id="hero-name">
              {SITE_IDENTITY.name}
            </h1>

            <p className="hero-positioning">“{SITE_IDENTITY.positioning}”</p>
            <p className="hero-narrative">{SITE_IDENTITY.narrative}</p>
            <p className="hero-bio">{SITE_IDENTITY.introText}</p>

            <div className="hero-actions">
              <a href="#work" className="btn-primary">
                <span>Explore my work</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>

              <a href="#gallery" className="btn-secondary">
                <span>View art gallery</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import SectionHeading from '../components/SectionHeading';
import { ABOUT_DATA } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section className="section-block" id="about" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          id="about-heading"
          title="About Me"
          subtitle="Combining visual curiosity, structured engineering study, and thoughtful problem solving."
        />

        <div className="about-top-row">
          <div className="about-copy">
            <h3 className="about-lead">{ABOUT_DATA.headline}</h3>
            {ABOUT_DATA.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <div className="about-photo-medium">
            <img src={ABOUT_DATA.photo.src} alt={ABOUT_DATA.photo.alt} loading="lazy" />
          </div>
        </div>

        <div className="about-cards-grid">
          {ABOUT_DATA.details.map((card) => (
            <article key={card.label} className="about-detail-card" data-tone={card.tone}>
              <div className="about-detail-label">{card.label}</div>
              <h3 className="about-detail-title">{card.title}</h3>
              <p className="about-detail-body">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

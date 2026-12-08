import SectionHeading from '../components/SectionHeading';
import { TOOLKIT_GROUPS } from '../data/portfolioData';

export default function ToolkitSection() {
  return (
    <section className="section-block" id="toolkit" aria-labelledby="toolkit-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Toolkit"
          id="toolkit-heading"
          title="Creative & technical toolkit"
          subtitle="Tools, languages, and design systems I work with and am actively learning."
        />

        <div className="toolkit-grid">
          {TOOLKIT_GROUPS.map((group) => (
            <article
              key={group.id}
              className="toolkit-card"
              data-accent={group.accent}
            >
              <h3 className="toolkit-card-title">{group.title}</h3>
              <p className="toolkit-card-sub">{group.subtitle}</p>
              <div className="toolkit-chips">
                {group.items.map((item) => (
                  <span key={item} className="toolkit-chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

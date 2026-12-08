export default function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <header className="section-heading">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}

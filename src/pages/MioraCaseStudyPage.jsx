import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Expand,
  ExternalLink,
  HeartHandshake,
  Lock,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  MIORA_ARCHITECTURE,
  MIORA_CLASSIFIER_CLASSES,
  MIORA_DESIGN_SYSTEM,
  MIORA_EMOTIONS,
  MIORA_HERO,
  MIORA_MOODBOARD,
  MIORA_OVERVIEW,
  MIORA_PERSONA,
  MIORA_PROTOTYPE_URL,
  MIORA_REFLECTION,
  MIORA_RESEARCH,
  MIORA_SCENARIO_JOURNEY,
  MIORA_UI_SCREENS,
} from '../data/mioraCaseStudyData';
import StitchPreviewModal from '../components/StitchPreviewModal';
import ScaledStitchFrame from '../components/ScaledStitchFrame';
import '../styles/miora-case-study.css';

const SECTION_LINKS = [
  { id: 'miora-overview', label: '02 Overview' },
  { id: 'miora-research', label: '03 Research' },
  { id: 'miora-persona', label: '04 Persona' },
  { id: 'miora-journey', label: '05 Journey' },
  { id: 'miora-ia', label: '06 Architecture' },
  { id: 'miora-visual', label: '07 Visual Direction' },
  { id: 'miora-system', label: '08 Design System' },
  { id: 'miora-screens', label: '09 Final Screens' },
  { id: 'miora-prototype', label: '10 Prototype' },
  { id: 'miora-reflection', label: '11 Reflection' },
];

function OriginalEmotionWheel({ activeEmotion, onSelect }) {
  const cx = 170;
  const cy = 170;
  const rOuter = 150;
  const rInner = 58;
  const total = MIORA_EMOTIONS.length;
  const stepDeg = 360 / total;

  const polar = (r, deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const selected = MIORA_EMOTIONS.find((e) => e.name === activeEmotion) || MIORA_EMOTIONS[0];

  return (
    <div className="miora-wheel-widget">
      <svg
        viewBox="0 0 340 340"
        className="miora-wheel-svg"
        role="img"
        aria-label="Original nine-emotion visual identity wheel for Miora"
      >
        {MIORA_EMOTIONS.map((emotion, idx) => {
          const start = idx * stepDeg;
          const end = start + stepDeg;
          const mid = start + stepDeg / 2;
          const p1 = polar(rOuter, start + 1.5);
          const p2 = polar(rOuter, end - 1.5);
          const p3 = polar(rInner, end - 1.5);
          const p4 = polar(rInner, start + 1.5);
          const labelPos = polar((rOuter + rInner) / 2, mid);
          const isSelected = emotion.name === selected.name;

          const path = [
            `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
            `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
            `L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`,
            `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`,
            'Z',
          ].join(' ');

          return (
            <g
              key={emotion.name}
              className="miora-wheel-slice"
              onClick={() => onSelect(emotion.name)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${emotion.name} (${emotion.hex})`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(emotion.name);
                }
              }}
            >
              <path
                d={path}
                fill={emotion.hex}
                stroke={isSelected ? '#493D40' : '#FAF9F6'}
                strokeWidth={isSelected ? '3' : '2'}
                opacity={isSelected ? 1 : 0.9}
              />
              <circle
                cx={labelPos.x}
                cy={labelPos.y - 8}
                r="3.2"
                fill={emotion.darkText ? '#493D40' : '#FFFFFF'}
                opacity="0.75"
              />
              <text
                x={labelPos.x}
                y={labelPos.y + 7}
                textAnchor="middle"
                fill={emotion.darkText ? '#493D40' : '#FFFFFF'}
                fontSize="9.5"
                fontWeight="600"
                fontFamily="'DM Sans', sans-serif"
              >
                {emotion.name.length > 9 ? `${emotion.name.slice(0, 7)}…` : emotion.name}
              </text>
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r={rInner - 4} fill="#FAF9F6" stroke="#493D40" strokeWidth="1.5" />
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          fill="#493D40"
          fontSize="16"
          fontWeight="600"
          fontFamily="'Fraunces', serif"
        >
          Miora
        </text>
        <text
          x={cx}
          y={cy + 15}
          textAnchor="middle"
          fill="#685B5E"
          fontSize="14"
          fontFamily="'Caveat', cursive"
        >
          feelings
        </text>
      </svg>

      <div className="miora-wheel-readout" aria-live="polite">
        <span
          className="miora-wheel-dot"
          style={{ backgroundColor: selected.hex }}
          aria-hidden="true"
        />
        <div>
          <strong className="miora-wheel-name">{selected.name}</strong>
          <span className="miora-wheel-hex">{selected.hex}</span>
          <p className="miora-wheel-desc">{selected.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function MioraCaseStudyPage({ onNavigate, onInspectImage }) {
  const [activeScreenIndex, setActiveScreenIndex] = useState(null);
  const [selectedEmotion, setSelectedEmotion] = useState('Joy');
  const [dsSampleEmotion, setDsSampleEmotion] = useState('Anxiety');
  const [dsJournalText, setDsJournalText] = useState(
    'Today felt full, and writing it down helps separate what actually matters.'
  );

  const openFigJamLightbox = (item) => {
    if (!onInspectImage) return;
    onInspectImage({
      src: item.src,
      alt: item.alt,
      title: item.caption,
      categoryLabel: 'Miora • FigJam Documentation',
      medium: 'Original research & design board screenshot',
    });
  };

  return (
    <div className="miora-case-page">
      {/* SECTION 01 — HERO */}
      <section className="miora-hero" id="miora-hero" aria-labelledby="miora-title">
        <div className="container">
          <div className="miora-breadcrumb-row">
            <a
              href="/#work"
              className="miora-back-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#work');
              }}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Selected Work</span>
            </a>
            <span className="miora-eyebrow">UX/UI Case Study</span>
          </div>

          <div className="miora-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <p className="miora-category-line">{MIORA_HERO.category}</p>
              <h1 id="miora-title" className="miora-display-title">
                {MIORA_HERO.title}
              </h1>
              <p className="miora-hero-tagline">“{MIORA_HERO.tagline}”</p>
              <p className="miora-hero-summary">{MIORA_HERO.overviewSummary}</p>

              <dl className="miora-meta-grid">
                <div className="miora-meta-card">
                  <dt>Role</dt>
                  <dd>{MIORA_HERO.role}</dd>
                </div>
                <div className="miora-meta-card">
                  <dt>Tools &amp; Stack</dt>
                  <dd>{MIORA_HERO.tools.join(' • ')}</dd>
                </div>
              </dl>

              <div className="miora-hero-actions">
                <a href="#miora-screens" className="btn-primary">
                  <span>View Final UI Screens</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={MIORA_PROTOTYPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>Explore Prototype</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="miora-hero-preview-shell"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <div className="project-preview-chrome" aria-hidden="true">
                <span />
                <span />
                <span />
                <span className="project-preview-url">Miora — Landing Page Export</span>
              </div>
              <button
                type="button"
                className="miora-hero-iframe-btn"
                onClick={() => setActiveScreenIndex(0)}
                aria-label="Expand interactive Landing Page UI preview"
              >
                <div className="miora-hero-iframe-viewport">
                  <ScaledStitchFrame
                    src={MIORA_HERO.previewSrc}
                    title="Miora Landing Page UI preview"
                  />
                </div>
                <span className="miora-expand-pill" aria-hidden="true">
                  <Expand size={13} />
                  <span>Expand screen</span>
                </span>
              </button>
            </motion.div>
          </div>

          <nav className="miora-section-jumpbar" aria-label="Case study sections">
            {SECTION_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="miora-jump-pill">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 02 — PROJECT OVERVIEW */}
      <section className="section-block" id="miora-overview" aria-labelledby="miora-overview-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">02 / Project Overview</span>
            <h2 className="section-title" id="miora-overview-title">
              Designing a calmer space for self-reflection
            </h2>
          </header>

          <div className="miora-two-col">
            <article className="miora-editorial-card">
              <h3>What Miora Is</h3>
              <p>{MIORA_OVERVIEW.whatItIs}</p>
              <h3 style={{ marginTop: '1.35rem' }}>Problem Addressed</h3>
              <p>{MIORA_OVERVIEW.problem}</p>
            </article>

            <article className="miora-editorial-card miora-editorial-card--tinted">
              <h3>Project Objectives</h3>
              <ul className="miora-check-list">
                {MIORA_OVERVIEW.objectives.map((obj) => (
                  <li key={obj}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="miora-three-col" style={{ marginTop: '1.35rem' }}>
            {MIORA_OVERVIEW.contributions.map((item) => (
              <article key={item.label} className="miora-contribution-card">
                <span className="miora-card-kicker">{item.label}</span>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 03 — RESEARCH & DISCOVERY */}
      <section className="section-block" id="miora-research" aria-labelledby="miora-research-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">03 / Research &amp; Discovery</span>
            <h2 className="section-title" id="miora-research-title">
              Exploratory discovery with six respondents
            </h2>
            <p className="section-subtitle">{MIORA_RESEARCH.approach}</p>
          </header>

          <figure className="miora-board-figure">
            <button
              type="button"
              className="miora-board-trigger"
              onClick={() => openFigJamLightbox(MIORA_RESEARCH.screenshot)}
              aria-label="Expand FigJam Research & Insights screenshot"
            >
              <img
                src={MIORA_RESEARCH.screenshot.src}
                alt={MIORA_RESEARCH.screenshot.alt}
                loading="lazy"
              />
              <span className="miora-expand-pill" aria-hidden="true">
                <Expand size={13} />
                <span>Inspect board</span>
              </span>
            </button>
            <figcaption>{MIORA_RESEARCH.screenshot.caption}</figcaption>
          </figure>

          <div className="miora-two-col" style={{ marginTop: '1.5rem' }}>
            <article className="miora-editorial-card">
              <h3>Exploratory Area Ratings &amp; Themes</h3>
              <p className="miora-note-muted">
                Average ratings recorded across the 6 exploratory questionnaire respondents (non-representative discovery snapshot):
              </p>
              <div className="miora-ratings-grid">
                {MIORA_RESEARCH.areaRatings.map((row) => (
                  <div key={row.area} className="miora-rating-item">
                    <span>{row.area}</span>
                    <strong>{row.score}</strong>
                  </div>
                ))}
              </div>
              <h4 className="miora-subhead">Qualitative Findings</h4>
              <ul className="miora-bullet-list">
                {MIORA_RESEARCH.qualitativeThemes.map((theme) => (
                  <li key={theme}>{theme}</li>
                ))}
              </ul>
            </article>

            <article className="miora-editorial-card">
              <h3>User Pain Points (P01–P06)</h3>
              <ul className="miora-code-list">
                {MIORA_RESEARCH.painPoints.map((pt) => (
                  <li key={pt.code}>
                    <span className="miora-code-badge">{pt.code}</span>
                    <span>{pt.text}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="miora-editorial-card" style={{ marginTop: '1.35rem' }}>
            <h3>Design Opportunities (01–07)</h3>
            <div className="miora-opportunities-grid">
              {MIORA_RESEARCH.opportunities.map((opp) => (
                <div key={opp.code} className="miora-opp-card">
                  <span className="miora-opp-num">
                    Opportunity {opp.code} • {opp.area}
                  </span>
                  <p>{opp.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 04 — USER PERSONA */}
      <section className="section-block" id="miora-persona" aria-labelledby="miora-persona-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">04 / User Persona</span>
            <h2 className="section-title" id="miora-persona-title">
              {MIORA_PERSONA.name} — {MIORA_PERSONA.meta}
            </h2>
            <p className="section-subtitle">{MIORA_PERSONA.bio}</p>
          </header>

          <blockquote className="miora-persona-quote">{MIORA_PERSONA.quote}</blockquote>

          <figure className="miora-board-figure">
            <button
              type="button"
              className="miora-board-trigger"
              onClick={() => openFigJamLightbox(MIORA_PERSONA.screenshot)}
              aria-label="Expand FigJam User Persona screenshot"
            >
              <img
                src={MIORA_PERSONA.screenshot.src}
                alt={MIORA_PERSONA.screenshot.alt}
                loading="lazy"
              />
              <span className="miora-expand-pill" aria-hidden="true">
                <Expand size={13} />
                <span>Inspect persona</span>
              </span>
            </button>
            <figcaption>{MIORA_PERSONA.screenshot.caption}</figcaption>
          </figure>

          <div className="miora-four-col" style={{ marginTop: '1.5rem' }}>
            <article className="miora-persona-pillar">
              <h3>Goals</h3>
              <ul className="miora-bullet-list">
                {MIORA_PERSONA.goals.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="miora-persona-pillar">
              <h3>Frustrations</h3>
              <ul className="miora-bullet-list">
                {MIORA_PERSONA.frustrations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="miora-persona-pillar">
              <h3>Needs</h3>
              <ul className="miora-bullet-list">
                {MIORA_PERSONA.needs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="miora-persona-pillar">
              <h3>Motivations</h3>
              <ul className="miora-bullet-list">
                {MIORA_PERSONA.motivations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 05 — USER SCENARIO & JOURNEY */}
      <section className="section-block" id="miora-journey" aria-labelledby="miora-journey-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">05 / User Scenario &amp; Journey</span>
            <h2 className="section-title" id="miora-journey-title">
              A day with Miora: from overwhelm to clarity
            </h2>
            <p className="section-subtitle">
              Tracing how Priyanka moves from opening the landing page after a stressful day to journaling, optional pattern exploration, and supportive care.
            </p>
          </header>

          <div className="miora-two-col">
            <figure className="miora-board-figure">
              <button
                type="button"
                className="miora-board-trigger"
                onClick={() => openFigJamLightbox(MIORA_SCENARIO_JOURNEY.scenarioScreenshot)}
                aria-label="Expand FigJam User Scenario screenshot"
              >
                <img
                  src={MIORA_SCENARIO_JOURNEY.scenarioScreenshot.src}
                  alt={MIORA_SCENARIO_JOURNEY.scenarioScreenshot.alt}
                  loading="lazy"
                />
                <span className="miora-expand-pill" aria-hidden="true">
                  <Expand size={13} />
                  <span>Inspect scenario</span>
                </span>
              </button>
              <figcaption>{MIORA_SCENARIO_JOURNEY.scenarioScreenshot.caption}</figcaption>
            </figure>

            <figure className="miora-board-figure">
              <button
                type="button"
                className="miora-board-trigger"
                onClick={() => openFigJamLightbox(MIORA_SCENARIO_JOURNEY.expectationsScreenshot)}
                aria-label="Expand FigJam User Expectations screenshot"
              >
                <img
                  src={MIORA_SCENARIO_JOURNEY.expectationsScreenshot.src}
                  alt={MIORA_SCENARIO_JOURNEY.expectationsScreenshot.alt}
                  loading="lazy"
                />
                <span className="miora-expand-pill" aria-hidden="true">
                  <Expand size={13} />
                  <span>Inspect expectations</span>
                </span>
              </button>
              <figcaption>{MIORA_SCENARIO_JOURNEY.expectationsScreenshot.caption}</figcaption>
            </figure>
          </div>

          <figure className="miora-board-figure" style={{ marginTop: '1.5rem' }}>
            <button
              type="button"
              className="miora-board-trigger"
              onClick={() => openFigJamLightbox(MIORA_SCENARIO_JOURNEY.timelineScreenshot)}
              aria-label="Expand FigJam Scenario Timeline screenshot"
            >
              <img
                src={MIORA_SCENARIO_JOURNEY.timelineScreenshot.src}
                alt={MIORA_SCENARIO_JOURNEY.timelineScreenshot.alt}
                loading="lazy"
              />
              <span className="miora-expand-pill" aria-hidden="true">
                <Expand size={13} />
                <span>Inspect timeline</span>
              </span>
            </button>
            <figcaption>{MIORA_SCENARIO_JOURNEY.timelineScreenshot.caption}</figcaption>
          </figure>

          <div className="miora-journey-strip">
            {MIORA_SCENARIO_JOURNEY.steps.map((item) => (
              <div key={item.step} className="miora-journey-step">
                <span className="miora-step-num">{item.step}</span>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 06 — INFORMATION ARCHITECTURE & USER FLOW */}
      <section className="section-block" id="miora-ia" aria-labelledby="miora-ia-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">06 / Information Architecture &amp; User Flow</span>
            <h2 className="section-title" id="miora-ia-title">
              Product hierarchy centered on user control
            </h2>
            <p className="section-subtitle">
              Structuring Miora around a central Journal Hub so emotion prediction remains optional and every support destination stays one click away.
            </p>
          </header>

          <figure className="miora-board-figure">
            <button
              type="button"
              className="miora-board-trigger"
              onClick={() => openFigJamLightbox(MIORA_ARCHITECTURE.screenshot)}
              aria-label="Expand FigJam Product Architecture & User Flow screenshot"
            >
              <img
                src={MIORA_ARCHITECTURE.screenshot.src}
                alt={MIORA_ARCHITECTURE.screenshot.alt}
                loading="lazy"
              />
              <span className="miora-expand-pill" aria-hidden="true">
                <Expand size={13} />
                <span>Inspect architecture</span>
              </span>
            </button>
            <figcaption>{MIORA_ARCHITECTURE.screenshot.caption}</figcaption>
          </figure>

          <div className="miora-four-col" style={{ marginTop: '1.5rem' }}>
            {MIORA_ARCHITECTURE.pillars.map((pillar) => (
              <article key={pillar.title} className="miora-editorial-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 07 — VISUAL DESIGN DIRECTION */}
      <section className="section-block" id="miora-visual" aria-labelledby="miora-visual-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">07 / Visual Design Direction</span>
            <h2 className="section-title" id="miora-visual-title">
              Moodboard, emotion wheel &amp; storybook typography
            </h2>
            <p className="section-subtitle">
              Associating nine distinct feelings with approachable hues while keeping the interface grounded in warm paper surfaces and original geometric-botanical illustrations.
            </p>
          </header>

          <figure className="miora-board-figure">
            <button
              type="button"
              className="miora-board-trigger"
              onClick={() => openFigJamLightbox(MIORA_MOODBOARD.screenshot)}
              aria-label="Expand FigJam Moodboard screenshot"
            >
              <img
                src={MIORA_MOODBOARD.screenshot.src}
                alt={MIORA_MOODBOARD.screenshot.alt}
                loading="lazy"
              />
              <span className="miora-expand-pill" aria-hidden="true">
                <Expand size={13} />
                <span>Inspect moodboard</span>
              </span>
            </button>
            <figcaption>{MIORA_MOODBOARD.screenshot.caption}</figcaption>
          </figure>

          <div className="miora-visual-grid" style={{ marginTop: '1.5rem' }}>
            <article className="miora-editorial-card">
              <h3>Interactive Nine-Emotion Wheel</h3>
              <p>
                Click any slice to inspect how Miora pairs emotion names with clear hex tokens—replacing copyrighted character references from early moodboarding with an original illustrated wheel.
              </p>
              <OriginalEmotionWheel
                activeEmotion={selectedEmotion}
                onSelect={setSelectedEmotion}
              />
            </article>

            <article className="miora-editorial-card">
              <h3>Nine-Emotion Colour Identity</h3>
              <div className="miora-emotion-swatches">
                {MIORA_EMOTIONS.map((em) => (
                  <div key={em.name} className="miora-swatch-tile">
                    <span
                      className="miora-swatch-color"
                      style={{ backgroundColor: em.hex }}
                      aria-hidden="true"
                    />
                    <div>
                      <strong>{em.name}</strong>
                      <code>{em.hex}</code>
                    </div>
                  </div>
                ))}
              </div>

              <div className="miora-accuracy-callout" role="note">
                <strong>Model vs. Visual Scope Accuracy:</strong>
                <p>
                  The visual identity illustrates <strong>nine</strong> emotional categories, whereas Miora’s existing trained NLP classifier predicts <strong>six classes</strong>:{' '}
                  {MIORA_CLASSIFIER_CLASSES.join(', ')}. The UI never claims that the classifier predicts all nine categories or offers medical diagnoses.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 08 — DESIGN SYSTEM */}
      <section className="section-block" id="miora-system" aria-labelledby="miora-system-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">08 / Design System</span>
            <h2 className="section-title" id="miora-system-title">
              Tactile paper tokens &amp; accessible components
            </h2>
            <p className="section-subtitle">
              Warm ivory surfaces (#FAF9F6) and deep cocoa ink (#493D40) keep contrast legible while allowing emotion indicators to appear as bordered swatches rather than low-contrast text fills.
            </p>
          </header>

          {/* Surfaces & Typography */}
          <div className="miora-two-col">
            <article className="miora-editorial-card">
              <h3>Core Surface &amp; Ink Palette</h3>
              <div className="miora-surface-list">
                {MIORA_DESIGN_SYSTEM.surfaces.map((s) => (
                  <div key={s.token} className="miora-surface-row">
                    <span
                      className="miora-surface-chip"
                      style={{ backgroundColor: s.hex }}
                      aria-hidden="true"
                    />
                    <div>
                      <strong>{s.name}</strong>
                      <span className="miora-token-meta">
                        {s.token} • <code>{s.hex}</code>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="miora-editorial-card">
              <h3>Typography Scale</h3>
              <div className="miora-type-stack">
                {MIORA_DESIGN_SYSTEM.typography.map((t) => (
                  <div key={t.family} className="miora-type-sample">
                    <div className="miora-type-header">
                      <strong>{t.family}</strong>
                      <span>{t.role}</span>
                    </div>
                    <p className={t.className}>{t.sample}</p>
                    <small>{t.meta}</small>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Interactive Component Sticker Sheet */}
          <div className="miora-ds-sheet" style={{ marginTop: '1.5rem' }}>
            <div className="miora-ds-block">
              <h4>Navigation Bar</h4>
              <div className="miora-ds-navbar" aria-label="Miora navigation component sample">
                <span className="miora-ds-brand">Miora</span>
                <div className="miora-ds-navlinks">
                  <span className="is-active">Journal</span>
                  <span>Visualisation</span>
                  <span>Solvea</span>
                  <span>Therapist</span>
                  <span>Help &amp; Resources</span>
                </div>
              </div>
            </div>

            <div className="miora-two-col">
              <div className="miora-ds-block">
                <h4>Buttons</h4>
                <div className="miora-ds-row">
                  <button type="button" className="miora-btn-primary">
                    Save journal entry
                  </button>
                  <button type="button" className="miora-btn-secondary">
                    <Sparkles size={15} aria-hidden="true" />
                    <span>Analyse my emotions</span>
                  </button>
                  <button type="button" className="miora-btn-ghost">
                    <Lock size={14} aria-hidden="true" />
                    <span>Revoke consent</span>
                  </button>
                </div>
              </div>

              <div className="miora-ds-block">
                <h4>Emotion Indicators (Accessible Swatch + Label)</h4>
                <div className="miora-ds-row">
                  {MIORA_EMOTIONS.slice(0, 6).map((em) => (
                    <button
                      key={em.name}
                      type="button"
                      className={`miora-emotion-chip ${dsSampleEmotion === em.name ? 'is-selected' : ''}`}
                      onClick={() => setDsSampleEmotion(em.name)}
                    >
                      <span
                        className="miora-chip-dot"
                        style={{ backgroundColor: em.hex }}
                        aria-hidden="true"
                      />
                      <span>{em.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="miora-two-col">
              <div className="miora-ds-block">
                <h4>Cards</h4>
                <div className="miora-ds-sample-card">
                  <div className="miora-ds-card-top">
                    <span className="miora-font-hand" style={{ fontSize: '1.25rem', color: '#685B5E' }}>
                      Evening reflection
                    </span>
                    <span className="miora-emotion-chip is-selected">
                      <span
                        className="miora-chip-dot"
                        style={{
                          backgroundColor:
                            MIORA_EMOTIONS.find((e) => e.name === dsSampleEmotion)?.hex || '#F4B16B',
                        }}
                        aria-hidden="true"
                      />
                      <span>{dsSampleEmotion}</span>
                    </span>
                  </div>
                  <p style={{ margin: '0.5rem 0 0', fontFamily: "'DM Sans', sans-serif", color: '#493D40' }}>
                    Writing in private stays saved locally to your journal regardless of whether you run AI emotion analysis.
                  </p>
                </div>
              </div>

              <div className="miora-ds-block">
                <h4>Inputs</h4>
                <div className="miora-ds-inputs">
                  <div className="miora-input-wrap">
                    <Search size={15} aria-hidden="true" />
                    <input
                      type="text"
                      aria-label="Search journal entries or resources"
                      placeholder="Search reflections or helplines…"
                      readOnly
                    />
                  </div>
                  <textarea
                    rows={2}
                    aria-label="Sample journal reflection input"
                    value={dsJournalText}
                    onChange={(e) => setDsJournalText(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 09 — FINAL UI SCREENS (8 GOOGLE STITCH EXPORTS) */}
      <section className="section-block" id="miora-screens" aria-labelledby="miora-screens-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">09 / Final UI Screens</span>
            <h2 className="section-title" id="miora-screens-title">
              Eight Google Stitch screens across the Miora journey
            </h2>
            <p className="section-subtitle">
              Live rendered views of the original Google Stitch HTML exports. Click any screen to expand it in full desktop or mobile view.
            </p>
          </header>

          <div className="miora-screens-grid">
            {MIORA_UI_SCREENS.map((screen, index) => (
              <article key={screen.id} className="miora-screen-card">
                <button
                  type="button"
                  className="miora-screen-preview-btn"
                  onClick={() => setActiveScreenIndex(index)}
                  aria-label={`Expand ${screen.title} screen preview`}
                >
                  <div className="miora-screen-iframe-box">
                    <ScaledStitchFrame
                      src={screen.src}
                      title={`Miora ${screen.title} preview`}
                    />
                  </div>
                  <span className="miora-expand-pill" aria-hidden="true">
                    <Expand size={13} />
                    <span>Expand</span>
                  </span>
                </button>

                <div className="miora-screen-meta">
                  <span className="miora-screen-num">Screen {screen.number}</span>
                  <h3>{screen.title}</h3>
                  <p>{screen.purpose}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 10 — INTERACTIVE PROTOTYPE */}
      <section className="section-block" id="miora-prototype" aria-labelledby="miora-prototype-title">
        <div className="container">
          <div className="miora-prototype-banner">
            <div>
              <span className="section-eyebrow">10 / Interactive Prototype</span>
              <h2 className="section-title" id="miora-prototype-title">
                Explore the Google Stitch prototype
              </h2>
              <p className="section-subtitle" style={{ maxWidth: '58ch' }}>
                Inspect the interactive Google Stitch project containing all connected Miora screens, tokens, and flows in a new tab.
              </p>
            </div>

            <a
              href={MIORA_PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary miora-prototype-cta"
            >
              <span>Explore Prototype</span>
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <hr className="paper-divider" aria-hidden="true" />

      {/* SECTION 11 — REFLECTION & FUTURE SCOPE */}
      <section className="section-block" id="miora-reflection" aria-labelledby="miora-reflection-title">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">11 / Reflection &amp; Future Scope</span>
            <h2 className="section-title" id="miora-reflection-title">
              Honest learnings, boundaries &amp; next steps
            </h2>
            <p className="section-subtitle">
              Evaluating design decisions transparently—including what remains untested and how the AI classifier relates to the broader visual system.
            </p>
          </header>

          <div className="miora-two-col">
            <article className="miora-editorial-card">
              <h3>Design Challenges</h3>
              <ul className="miora-bullet-list">
                {MIORA_REFLECTION.challenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>

              <h3 style={{ marginTop: '1.35rem' }}>Decisions Informed by Research</h3>
              <ul className="miora-bullet-list">
                {MIORA_REFLECTION.researchDecisions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </article>

            <article className="miora-editorial-card">
              <h3>What I Learned</h3>
              <ul className="miora-bullet-list">
                {MIORA_REFLECTION.learned.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>

              <h3 style={{ marginTop: '1.35rem' }}>Current Limitations</h3>
              <ul className="miora-bullet-list">
                {MIORA_REFLECTION.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="miora-editorial-card miora-future-card" style={{ marginTop: '1.35rem' }}>
            <div className="miora-future-head">
              <HeartHandshake size={20} color="#9B3456" aria-hidden="true" />
              <h3>Future Improvements</h3>
            </div>
            <ul className="miora-bullet-list">
              {MIORA_REFLECTION.future.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <StitchPreviewModal
        screens={MIORA_UI_SCREENS}
        activeIndex={activeScreenIndex}
        onSelectIndex={setActiveScreenIndex}
        onClose={() => setActiveScreenIndex(null)}
      />
    </div>
  );
}

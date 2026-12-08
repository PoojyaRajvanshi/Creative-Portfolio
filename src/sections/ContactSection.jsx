import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { CONTACT_DATA } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section-block" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          id="contact-heading"
          title="Get in touch"
          subtitle="Open to design, front-end, and collaborative software opportunities."
        />

        <div className="contact-card">
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                fontWeight: 600,
                margin: '0 0 0.75rem',
                lineHeight: 1.15,
              }}
            >
              {CONTACT_DATA.heading}
            </h3>
            <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>
              {CONTACT_DATA.subtext}
            </p>
          </div>

          <div className="contact-links-grid">
            <div className="contact-item">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="contact-item-left"
                style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}
              >
                <Mail size={19} color="#9B3456" aria-hidden="true" />
                <div>
                  <span className="contact-item-label">Email</span>
                  <span className="contact-item-value">{CONTACT_DATA.email}</span>
                </div>
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Check size={13} aria-hidden="true" /> Copied
                  </span>
                ) : (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Copy size={13} aria-hidden="true" /> Copy
                  </span>
                )}
              </button>
            </div>

            <a
              href={CONTACT_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-item-left">
                <Linkedin size={19} color="#9B3456" aria-hidden="true" />
                <div>
                  <span className="contact-item-label">LinkedIn</span>
                  <span className="contact-item-value">{CONTACT_DATA.linkedinLabel}</span>
                </div>
              </div>
              <ArrowUpRight size={17} color="#9B3456" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-item-left">
                <Github size={19} color="#9B3456" aria-hidden="true" />
                <div>
                  <span className="contact-item-label">GitHub</span>
                  <span className="contact-item-value">{CONTACT_DATA.githubLabel}</span>
                </div>
              </div>
              <ArrowUpRight size={17} color="#9B3456" aria-hidden="true" />
            </a>

            {CONTACT_DATA.resumeUrl ? (
              <a
                href={CONTACT_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-item-left">
                  <FileText size={19} color="#9B3456" aria-hidden="true" />
                  <div>
                    <span className="contact-item-label">Resume</span>
                    <span className="contact-item-value">View Resume (PDF)</span>
                  </div>
                </div>
                <ArrowUpRight size={17} color="#496B50" aria-hidden="true" />
              </a>
            ) : (
              <div className="resume-placeholder-box" aria-label="Resume link placeholder">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 600 }}>
                  <FileText size={18} aria-hidden="true" />
                  <span>Resume Link (Placeholder)</span>
                </div>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.84rem' }}>
                  {CONTACT_DATA.resumePlaceholderNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

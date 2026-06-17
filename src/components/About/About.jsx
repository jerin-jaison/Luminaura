import React from 'react';
import './About.css';

// Core values from the PDF
const coreValues = [
  {
    label: 'Precision',
    desc: 'Every pixel, frame, and color choice has a definitive purpose.',
  },
  {
    label: 'Innovation',
    desc: 'Continually pushing the boundaries of AI integrations, modern motion styling, and digital art.',
  },
  {
    label: 'Partnership',
    desc: "We don't just work for you; we build and scale with you.",
  },
];

export default function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-heading">
      <div className="container">
        {/* Intro row */}
        <div className="about__intro">
          <div className="about__intro-left">
            <div className="overline">Who We Are</div>
            <h2 id="about-heading" className="section-title">
              The Confluence of<br />
              <span className="text-gradient">Strategy and Creativity.</span>
            </h2>
          </div>
          <div className="about__intro-right">
            <p className="about__lead">
              Luminaura Media Solutions was founded on a simple premise: to bridge
              the gap between creative imagination and strategic business growth.
            </p>
            <p className="about__body">
              We are a lean, agile media and design collective that treats your
              business like our own. Our team thrives at the intersection of
              cutting-edge technology and human-centric design. By leveraging
              advanced creative tools, dynamic motion graphics, and deep marketing
              insights, we build visual experiences that don't just fill space —
              they command attention.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="about__values-section">
          <div className="overline" style={{ marginBottom: 'var(--space-8)' }}>Our Core Values</div>
          <div className="about__values-grid">
            {coreValues.map(({ label, desc }) => (
              <div key={label} className="about__value-card card">
                <div className="about__value-icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
                    <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M10 16l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="about__value-label">{label}</h3>
                <p className="about__value-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* About statement strip */}
        <div className="about__cta-strip">
          <div className="about__cta-text">
            <p className="about__cta-quote">
              "At Luminaura Media Solutions, we blend strategic thinking with
              cutting-edge creativity to illuminate your brand's true potential.
              We don't just design; we build visual identities that connect,
              engage, and drive growth."
            </p>
          </div>
          <div className="about__cta-divider" aria-hidden="true" />
          <div className="about__cta-meta">
            <span className="about__cta-studio">Luminaura Media Solutions</span>
            <span className="about__cta-location">Kerala, India · Serving Clients Globally</span>
          </div>
        </div>
      </div>
    </section>
  );
}

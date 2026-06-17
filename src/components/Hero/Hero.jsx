import React from 'react';
import './Hero.css';

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" id="hero" aria-label="Hero section">
      {/* Background decorative elements */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="overline animate-fade-up">
            Graphic Design · Motion Graphics · Digital Branding
          </div>

          <h1 className="hero__title animate-fade-up delay-1">
            Illuminating Brands.
            <br />
            <em className="hero__title-em">Elevating Impact.</em>
          </h1>

          <p className="hero__subtitle animate-fade-up delay-2">
            We blend strategic thinking with breathtaking graphic design, motion graphics,
            and digital branding to transform your vision into a powerful market presence.
          </p>

          <div className="hero__actions animate-fade-up delay-3">
            <button
              className="btn btn-primary hero__btn-primary"
              onClick={() => scrollTo('#contact')}
            >
              Let's Build Your Brand
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollTo('#portfolio')}
            >
              View Our Work
            </button>
          </div>

          <div className="hero__stats animate-fade-up delay-4">
            {[
              { value: '5+',  label: 'Years of Craft'    },
              { value: '80+', label: 'Brands Elevated'   },
              { value: '3×',  label: 'Award Recognition' },
            ].map(({ value, label }) => (
              <div className="hero__stat" key={label}>
                <span className="hero__stat-value">{value}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual / showcase side */}
        <div className="hero__visual animate-scale-in delay-2" aria-hidden="true">
          <div className="hero__canvas">
            <div className="hero__canvas-ring hero__canvas-ring--outer" />
            <div className="hero__canvas-ring hero__canvas-ring--mid" />
            <div className="hero__canvas-logo">
              <img src="/logo-mark.png" alt="" className="hero__canvas-logo-img" />
            </div>
            <div className="hero__floating-card hero__floating-card--1">
              <span className="hero__floating-icon">✦</span>
              <span>Digital Branding</span>
            </div>
            <div className="hero__floating-card hero__floating-card--2">
              <span className="hero__floating-icon">◈</span>
              <span>Motion Graphics</span>
            </div>
            <div className="hero__floating-card hero__floating-card--3">
              <span className="hero__floating-icon">◉</span>
              <span>Marketing Design</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import './Portfolio.css';

const categories = ['All', 'Branding', 'Motion', 'Print', 'Digital'];

const projects = [
  {
    id: 'p1',
    title: 'Arambh Organics',
    category: 'Branding',
    tags: ['Brand Identity', 'Packaging'],
    desc: 'Complete brand identity for an organic lifestyle startup — from logo to packaging system.',
    accent: '#6B9E4A',
    pattern: 'leaves',
  },
  {
    id: 'p2',
    title: 'Pulse Motion Reel',
    category: 'Motion',
    tags: ['Motion Graphics', 'Video'],
    desc: 'Dynamic showreel with kinetic typography and brand animation for a fitness brand.',
    accent: '#E84393',
    pattern: 'waves',
  },
  {
    id: 'p3',
    title: 'Kochi Craft Co.',
    category: 'Branding',
    tags: ['Brand Identity', 'Stationery'],
    desc: 'Heritage-inspired identity system celebrating Kerala artisan craftsmanship.',
    accent: '#D97706',
    pattern: 'dots',
  },
  {
    id: 'p4',
    title: 'Vela Restaurant Group',
    category: 'Print',
    tags: ['Print', 'Menu Design'],
    desc: 'Elevated menu system and print collateral for a fine-dining restaurant group.',
    accent: '#1D4ED8',
    pattern: 'stripes',
  },
  {
    id: 'p5',
    title: 'NovaTech UI System',
    category: 'Digital',
    tags: ['UI Design', 'Web Design'],
    desc: 'Full visual design system and landing page for a SaaS platform launch.',
    accent: '#7C3AED',
    pattern: 'grid',
  },
  {
    id: 'p6',
    title: 'Dew Skincare',
    category: 'Branding',
    tags: ['Brand Identity', 'Packaging'],
    desc: 'Clean, minimal brand identity and packaging for a premium skincare line.',
    accent: '#0D9488',
    pattern: 'circles',
  },
];

const svgPatterns = {
  leaves: (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio__card-svg">
      <path d="M40 160 Q60 80 120 40 Q100 120 40 160z" fill="white" opacity="0.15"/>
      <path d="M80 180 Q120 100 180 60 Q150 150 80 180z" fill="white" opacity="0.1"/>
    </svg>
  ),
  waves: (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio__card-svg">
      <path d="M0 100 Q50 60 100 100 Q150 140 200 100" stroke="white" strokeWidth="2" opacity="0.3" fill="none"/>
      <path d="M0 130 Q50 90 100 130 Q150 170 200 130" stroke="white" strokeWidth="2" opacity="0.2" fill="none"/>
      <path d="M0 70 Q50 30 100 70 Q150 110 200 70" stroke="white" strokeWidth="2" opacity="0.15" fill="none"/>
    </svg>
  ),
  dots: (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio__card-svg">
      {[...Array(5)].map((_, r) => [...Array(5)].map((_, c) => (
        <circle key={`${r}-${c}`} cx={30 + c * 36} cy={30 + r * 36} r="4" fill="white" opacity="0.2"/>
      )))}
    </svg>
  ),
  stripes: (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio__card-svg">
      {[0,1,2,3,4].map(i => (
        <line key={i} x1={-40 + i * 60} y1="0" x2={i * 60 + 60} y2="200" stroke="white" strokeWidth="2" opacity="0.15"/>
      ))}
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio__card-svg">
      {[0,1,2,3,4].map(i => (
        <React.Fragment key={i}>
          <line x1={0} y1={i * 50} x2={200} y2={i * 50} stroke="white" strokeWidth="1" opacity="0.15"/>
          <line x1={i * 50} y1={0} x2={i * 50} y2={200} stroke="white" strokeWidth="1" opacity="0.15"/>
        </React.Fragment>
      ))}
    </svg>
  ),
  circles: (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="portfolio__card-svg">
      <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="1" opacity="0.15"/>
      <circle cx="100" cy="100" r="55" stroke="white" strokeWidth="1" opacity="0.12"/>
      <circle cx="100" cy="100" r="30" stroke="white" strokeWidth="1" opacity="0.1"/>
    </svg>
  ),
};

export default function Portfolio() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active);

  return (
    <section className="portfolio section" id="portfolio" aria-labelledby="portfolio-heading">
      <div className="container">
        <div className="portfolio__header">
          <div className="overline">Featured Work</div>
          <h2 id="portfolio-heading" className="section-title">
            A glimpse into how we<br />
            <span className="text-gradient">help brands shine.</span>
          </h2>
          <p className="section-subtitle">
            A curated selection from our studio — each project a testament to
            the power of intentional visual communication.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="portfolio__filters" role="tablist" aria-label="Filter portfolio by category">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`portfolio__filter ${active === cat ? 'portfolio__filter--active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="portfolio__grid" role="tabpanel">
          {filtered.map((p, i) => (
            <article
              key={p.id}
              className="portfolio__card"
              style={{ '--card-accent': p.accent, animationDelay: `${i * 80}ms` }}
              tabIndex={0}
              aria-label={`${p.title} – ${p.category}`}
            >
              {/* Colourful thumbnail */}
              <div className="portfolio__card-thumb">
                {svgPatterns[p.pattern]}
                <div className="portfolio__card-overlay">
                  <div className="portfolio__card-tags">
                    {p.tags.map(t => (
                      <span key={t} className="portfolio__card-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="portfolio__card-info">
                <h3 className="portfolio__card-title">{p.title}</h3>
                <p className="portfolio__card-desc">{p.desc}</p>
                <div className="portfolio__card-footer">
                  <span className="tag">{p.category}</span>
                  <button className="btn btn-ghost" aria-label={`View ${p.title} case study`}>
                    View Project
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

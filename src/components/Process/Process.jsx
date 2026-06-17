import React from 'react';
import './Process.css';

// Exact process steps from the Luminaura PDF content blueprint
const steps = [
  {
    num: '01',
    title: 'Discovery',
    body: 'We deep-dive into your business goals, target audience metrics, and competitive industry landscape.',
    duration: 'Phase 1',
  },
  {
    num: '02',
    title: 'Concept & Strategy',
    body: 'We brainstorm, mood-board, and develop the explicit creative direction for your project.',
    duration: 'Phase 2',
  },
  {
    num: '03',
    title: 'Design & Refine',
    body: 'Our design team crafts the visuals, iterating with precision based on collaborative client feedback.',
    duration: 'Phase 3',
  },
  {
    num: '04',
    title: 'Launch & Scale',
    body: 'We deliver production-ready, high-resolution assets fully optimized for multi-platform distribution.',
    duration: 'Phase 4',
  },
];

export default function Process() {
  return (
    <section className="process section" id="process" aria-labelledby="process-heading">
      <div className="container">
        <div className="process__header">
          <div className="overline">The Luminaura Process</div>
          <h2 id="process-heading" className="section-title">
            Our Framework. <span className="text-gradient">Refined.</span>
          </h2>
          <p className="section-subtitle">
            A transparent breakdown of how we take a project from concept to delivery —
            keeping you informed at every step.
          </p>
        </div>

        <div className="process__track" role="list" aria-label="Design process steps">
          {/* Connecting line */}
          <div className="process__line" aria-hidden="true" />

          {steps.map(({ num, title, body, duration }, i) => (
            <article
              key={num}
              className="process__step"
              role="listitem"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <div className="process__step-num" aria-hidden="true">{num}</div>
              <div className="process__step-card card">
                <div className="process__step-header">
                  <h3 className="process__step-title">{title}</h3>
                  <span className="process__step-duration">{duration}</span>
                </div>
                <p className="process__step-body">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import './Philosophy.css';

// Source: PDF — "Beyond Aesthetics: Design That Drives Growth"
const pillars = [
  {
    num: '01',
    title: 'Precision.',
    body: 'Every pixel, frame, and color choice has a definitive purpose. We never create by accident — everything is intentional, disciplined, and in service of your brand.',
  },
  {
    num: '02',
    title: 'Innovation.',
    body: 'Continually pushing the boundaries of AI integrations, modern motion styling, and digital art. We stay ahead so your brand stays relevant.',
  },
  {
    num: '03',
    title: 'Partnership.',
    body: "We don't just work for you; we build and scale with you. Your business goals are our creative brief, and your success is our measure of excellence.",
  },
];

export default function Philosophy() {
  return (
    <section className="philosophy section" id="philosophy" aria-labelledby="philosophy-heading">
      {/* Decorative side text */}
      <div className="philosophy__watermark" aria-hidden="true">PHILOSOPHY</div>

      <div className="container philosophy__container">
        {/* Left — header */}
        <div className="philosophy__left">
          <div className="overline">Core Philosophy</div>
          <h2 id="philosophy-heading" className="section-title">
            Beyond Aesthetics:
            <br />
            <em className="philosophy__em">Design That Drives Growth.</em>
          </h2>
          <p className="section-subtitle">
            At Luminaura Media Solutions, we believe great design isn't just about
            looking good — it's about speaking clearly, commanding attention, and
            driving real business results. Whether you are a startup launching your
            identity or an established business scaling your media presence, we craft
            bespoke visual ecosystems that resonate with your audience.
          </p>
          <div className="philosophy__signature" aria-label="Signature element">
            <div className="philosophy__sig-line" />
            <span>The Luminaura Studio</span>
          </div>
        </div>

        {/* Right — core values */}
        <ol className="philosophy__pillars" aria-label="Core values">
          {pillars.map(({ num, title, body }, i) => (
            <li key={num} className="philosophy__pillar" style={{ animationDelay: `${i * 100}ms` }}>
              <span className="philosophy__pillar-num" aria-hidden="true">{num}</span>
              <div className="philosophy__pillar-body">
                <h3 className="philosophy__pillar-title">{title}</h3>
                <p className="philosophy__pillar-text">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import React from 'react';
import './Services.css';

// Services exactly as defined in the Luminaura PDF content blueprint
const services = [
  {
    id: 'digital-branding',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 32l6-12 6 10 4-6 6 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="20" r="3" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
    title: 'Digital Branding & Identity',
    tagline: 'Your brand is your handshake.',
    description:
      'Your brand is your handshake, your story, and your reputation. We design cohesive identities that leave a lasting impression.',
    bullets: [
      'Logo Design & Full Brand Guidelines',
      'Corporate Typography & Color Palettes',
      'Brand Collateral & Executive Stationery',
    ],
  },
  {
    id: 'marketing-design',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="10" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 38v4M32 38v4M12 42h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <rect x="10" y="16" width="28" height="16" rx="2" fill="currentColor" opacity="0.1"/>
        <path d="M18 24h12M18 20h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'High-Impact Poster & Marketing Design',
    tagline: 'Turn heads. Drive conversions.',
    description:
      'Turn heads and drive conversions. From digital campaigns to print media, we design high-converting visual assets tailored for regional and global markets.',
    bullets: [
      'Social Media Creatives & Ad Campaigns',
      'Event Posters & Large-Format Banners',
      'Product Packaging & Promotional Materials',
    ],
  },
  {
    id: 'motion-graphics',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2"/>
        <path d="M20 18l10 6-10 6V18z" fill="currentColor"/>
        <path d="M8 24h4M36 24h4M24 8v4M24 36v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Motion Graphics & Video Editing',
    tagline: 'Bring your brand to life.',
    description:
      'Bring your brand to life. We combine dynamic motion design with cinematic storytelling to make your content unmissable in a crowded digital feed.',
    bullets: [
      'Explainer Videos & Title Animations',
      'Social Media Reels, TikToks, & Promos',
      'Dynamic Logo Reveals & Intros',
    ],
  },
  {
    id: 'print-package',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 8h24v32H12z" stroke="currentColor" strokeWidth="2" rx="2"/>
        <path d="M8 16h32M8 32h32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
        <path d="M18 24h12M18 20h8M18 28h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="30" y="36" width="12" height="8" rx="2" fill="var(--color-primary)" opacity="0.7"/>
      </svg>
    ),
    title: 'Print & Package Design',
    tagline: 'Premium, production-ready designs.',
    description:
      'Premium, production-ready designs for merchandise, business stationery, and product packaging. Tangible brand impressions that last.',
    bullets: [
      'Product Packaging & Label Design',
      'Business Stationery & Merchandise',
      'Large-Format Print & Exhibition Materials',
    ],
  },
];

export default function Services() {
  return (
    <section className="services section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="services__header">
          <div className="overline">Our Services</div>
          <h2 id="services-heading" className="section-title services__title">
            Craft that makes<br />
            <span className="text-gradient">brands unforgettable.</span>
          </h2>
          <p className="section-subtitle">
            From the first sketch to the final frame, every service we offer is
            designed to give your brand an edge that lasts.
          </p>
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <article
              key={s.id}
              className="services__card card"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="services__card-icon" aria-hidden="true">
                {s.icon}
              </div>
              <div className="services__card-body">
                <p className="services__card-tagline">{s.tagline}</p>
                <h3 className="services__card-title">{s.title}</h3>
                <p className="services__card-desc">{s.description}</p>
                <ul className="services__bullets" aria-label={`${s.title} deliverables`}>
                  {s.bullets.map((b) => (
                    <li key={b} className="services__bullet">
                      <span className="services__bullet-dot" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

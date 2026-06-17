import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        {/* Brand column */}
        <div className="footer__brand">
          <a
            href="#hero"
            className="footer__logo"
            onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }}
            aria-label="Luminaura — back to top"
          >
            <img src="/logo.png" alt="Luminaura" height="32" className="footer__logo-img" />
            <span className="footer__logo-text">Luminaura</span>
          </a>
          <p className="footer__tagline">
            Craft that makes brands unforgettable.
          </p>
          <address className="footer__address">
            <a href="mailto:hello@luminauramedia.com" className="footer__email">
              hello@luminauramedia.com
            </a>
            <span className="footer__location">Kerala, India · Serving Clients Globally</span>
          </address>
        </div>

        {/* Quick links */}
        <nav className="footer__nav" aria-label="Footer navigation">
          <div className="footer__nav-col">
            <p className="footer__nav-heading">Studio</p>
            <ul>
              {[
                { label: 'Work',       href: '#portfolio'  },
                { label: 'Services',   href: '#services'   },
                { label: 'Process',    href: '#process'    },
                { label: 'About',      href: '#about'      },
              ].map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="footer__link"
                    onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__nav-col">
            <p className="footer__nav-heading">Connect</p>
            <ul>
              <li><a href="https://instagram.com/luminaura.media" target="_blank" rel="noopener noreferrer" className="footer__link">@luminaura.media</a></li>
              <li><a href="https://behance.net/luminaura"          target="_blank" rel="noopener noreferrer" className="footer__link">behance.net/luminaura</a></li>
              <li><a href="https://linkedin.com/company/luminaura" target="_blank" rel="noopener noreferrer" className="footer__link">LinkedIn</a></li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {year} Luminaura Media Solutions. All rights reserved.
          </p>
          <p className="footer__made">
            Designed & developed with care in Kerala 🌴
          </p>
        </div>
      </div>
    </footer>
  );
}

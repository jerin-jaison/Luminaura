import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const navLinks = [
  { label: 'Work',       href: '#portfolio' },
  { label: 'Services',   href: '#services'  },
  { label: 'Process',    href: '#process'   },
  { label: 'About',      href: '#about'     },
  { label: 'Contact',    href: '#contact'   },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
      <nav className="navbar__inner container" aria-label="Main navigation">

        {/* Logo */}
        <a
          href="#hero"
          className="navbar__logo"
          onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }}
          aria-label="Luminaura Media Solutions – Back to top"
        >
          <img
            src="/logo.png"
            alt="Luminaura Logo"
            className="navbar__logo-img"
            height="36"
          />
          <span className="navbar__logo-text">Luminaura</span>
        </a>

        {/* Desktop links */}
        <ul className="navbar__links" role="list">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="navbar__link"
                onClick={(e) => { e.preventDefault(); scrollTo(href); }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="btn btn-primary navbar__cta"
          onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
        >
          Let's Talk
        </a>

        {/* Mobile hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul role="list">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="navbar__mobile-link" onClick={(e) => { e.preventDefault(); scrollTo(href); }}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn btn-primary navbar__mobile-cta" onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}>
              Let's Talk
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

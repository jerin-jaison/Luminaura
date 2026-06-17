import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({
    fullName: '',
    company: '',
    services: [],
    budget: '',
    goals: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInput  = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleCheck  = (e) => {
    const val = e.target.value;
    setForm(f => ({
      ...f,
      services: e.target.checked
        ? [...f.services, val]
        : f.services.filter(s => s !== val),
    }));
  };
  const submit = (e) => { e.preventDefault(); setSubmitted(true); };

  const serviceOptions = [
    'Branding & Identity',
    'Marketing Design',
    'Motion Graphics',
    'Print & Package Design',
  ];

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-heading">
      {/* Accent band */}
      <div className="contact__band" aria-hidden="true" />

      <div className="container">
        <div className="contact__grid">
          {/* Left */}
          <div className="contact__left">
            <div className="overline">Get In Touch</div>
            <h2 id="contact-heading" className="section-title contact__title">
              Let's Start<br />
              <em className="contact__em">a Project.</em>
            </h2>
            <p className="contact__body">
              Have a vision in mind? Or need help figuring out your brand's next
              visual step? We are here to help.
            </p>

            <ul className="contact__details" aria-label="Contact information">
              <li className="contact__detail">
                <span className="contact__detail-icon" aria-hidden="true">✉</span>
                <a href="mailto:hello@luminauramedia.com" className="contact__detail-link">
                  hello@luminauramedia.com
                </a>
              </li>
              <li className="contact__detail">
                <span className="contact__detail-icon" aria-hidden="true">◎</span>
                <span>Kerala, India (Serving Clients Globally)</span>
              </li>
            </ul>

            <div className="contact__socials">
              <a
                href="https://instagram.com/luminaura.media"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
                aria-label="Luminaura on Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="5"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
                @luminaura.media
              </a>
              <a
                href="https://behance.net/luminaura"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
                aria-label="Luminaura on Behance"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
                  <path d="M7.5 11.5h-3V9H7c.8 0 1.5.4 1.5 1.2S8.3 11.5 7.5 11.5zM4.5 13.5H7c1 0 2 .5 2 1.5S8.1 16.5 7 16.5H4.5V13.5zm0-9C2 4.5 2 7 2 7v10c0 3 2.5 3 3 3h6c2 0 4-1.5 4-4 0-1.5-1-3-2.5-3.5C14 11.8 14.5 11 14.5 9c0-2.5-2-3.5-4-3.5H4.5zM16 7h6m-3-1.5v3M17 14.5c0-2.5 1.5-4 3.5-4s3.5 1.5 3.5 4c0 .3 0 .5-.1.5H17zm0 1h5c-.5 1.5-1.5 2-2.5 2-1.5 0-2.5-1-2.5-2z"/>
                </svg>
                behance.net/luminaura
              </a>
              <a
                href="https://linkedin.com/company/luminaura"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
                aria-label="Luminaura on LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S.02 4.88.02 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.1C12.9 9.1 14.7 8 17 8c4.2 0 5 2.8 5 6.4V24h-4v-8.6c0-2.1 0-4.7-2.9-4.7s-3.3 2.3-3.3 4.6V24h-4V8.5z"/>
                </svg>
                linkedin.com/company/luminaura
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="contact__right">
            {submitted ? (
              <div className="contact__success" role="status">
                <div className="contact__success-icon" aria-hidden="true">✓</div>
                <h3>Thank you!</h3>
                <p>Your message has landed. We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form
                className="contact__form"
                onSubmit={submit}
                aria-label="Project inquiry form"
                noValidate
              >
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="contact-fullName" className="contact__label">Full Name</label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      className="contact__input"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={handleInput}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-company" className="contact__label">Company / Brand Name</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      className="contact__input"
                      placeholder="Your company or brand"
                      value={form.company}
                      onChange={handleInput}
                      autoComplete="organization"
                    />
                  </div>
                </div>

                {/* Services checkboxes */}
                <div className="contact__field">
                  <p className="contact__label" id="services-label">Services Required</p>
                  <div
                    className="contact__checkboxes"
                    role="group"
                    aria-labelledby="services-label"
                  >
                    {serviceOptions.map((opt) => (
                      <label key={opt} className="contact__checkbox-label">
                        <input
                          type="checkbox"
                          className="contact__checkbox"
                          value={opt}
                          checked={form.services.includes(opt)}
                          onChange={handleCheck}
                        />
                        <span className="contact__checkbox-custom" aria-hidden="true" />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-budget" className="contact__label">Project Budget & Timeline</label>
                  <input
                    id="contact-budget"
                    name="budget"
                    type="text"
                    className="contact__input"
                    placeholder="e.g. ₹50,000 – ₹1,00,000 · 4 weeks"
                    value={form.budget}
                    onChange={handleInput}
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-goals" className="contact__label">Tell us about your project goals</label>
                  <textarea
                    id="contact-goals"
                    name="goals"
                    rows={5}
                    className="contact__input contact__textarea"
                    placeholder="Share your vision, goals, target audience, and any other details…"
                    value={form.goals}
                    onChange={handleInput}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary contact__submit">
                  Send Inquiry
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

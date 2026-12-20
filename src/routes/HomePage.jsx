import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'

export default function HomePage({ content }) {
  return (
    <>
      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{content.hero.eyebrow}</p>
          <h1>{content.hero.title}</h1>
          <p className="hero-description">{content.hero.description}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/#contact">{content.hero.primaryAction}<span aria-hidden="true">↗</span></Link>
            <Link className="button button-quiet" to="/services">{content.hero.secondaryAction}<span aria-hidden="true">↓</span></Link>
          </div>
          <div className="hero-note">
            <span className="note-rule" aria-hidden="true" />
            <p>{content.hero.note}</p>
          </div>
        </div>
        <div className="hero-art" aria-label={content.hero.imageAlt} role="img">
          <span className="hero-orbit orbit-one" aria-hidden="true" />
          <span className="hero-orbit orbit-two" aria-hidden="true" />
          <img src="/images/woman1.png" alt="" fetchPriority="high" />
          <div className="floating-note">
            <span className="floating-note-mark" aria-hidden="true">✓</span>
            <span>{content.hero.imageNote}</span>
          </div>
          <span className="hero-caption">{content.hero.imageCaption}</span>
        </div>
      </section>

      <section className="trust-strip" aria-label={content.trustLabel}>
        <div className="trust-inner">
          <span>{content.trustLabel}</span>
          <strong>{content.trustItems[0]}</strong>
          <span className="trust-divider" aria-hidden="true" />
          <strong>{content.trustItems[1]}</strong>
          <span className="trust-divider" aria-hidden="true" />
          <strong>{content.trustItems[2]}</strong>
        </div>
      </section>

      <section className="section-wrap services-section" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{content.services.eyebrow}</p>
            <h2>{content.home.servicesTitle}</h2>
          </div>
          <p className="section-intro">{content.home.servicesIntro}</p>
        </div>
        <div className="service-grid">
          {content.services.items.map((service, index) => (
            <ServiceCard
              content={content}
              index={index}
              key={service.slug}
              service={service}
            />
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-wrap about-layout">
          <div className="about-visual">
            <img src="/images/bunch-of-things.png" alt="" loading="lazy" />
            <p className="visual-caption">{content.about.imageCaption}</p>
          </div>
          <div className="about-copy">
            <p className="eyebrow">{content.about.eyebrow}</p>
            <h2>{content.about.title}</h2>
            <p className="about-lead">{content.about.lead}</p>
            <p>{content.about.description}</p>
            <ul className="about-points">
              {content.about.points.map((point) => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}
            </ul>
            <Link className="inline-link" to="/about">{content.home.aboutAction}<span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section-wrap process-section">
        <div className="section-heading process-heading">
          <div>
            <p className="eyebrow">{content.process.eyebrow}</p>
            <h2>{content.home.processTitle}</h2>
          </div>
          <p className="section-intro">{content.process.intro}</p>
        </div>
        <div className="process-grid">
          {content.process.steps.map((step, index) => (
            <article className="process-step" key={step.title}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="faq-section">
        <div className="section-wrap faq-layout">
          <div className="faq-intro">
            <p className="eyebrow">{content.faq.eyebrow}</p>
            <h2>{content.home.faqTitle}</h2>
            <p>{content.faq.intro}</p>
            <Link className="inline-link" to="/#contact">{content.faq.action}<span aria-hidden="true">↗</span></Link>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}<span aria-hidden="true">+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-card">
          <div>
            <p className="eyebrow">{content.contact.eyebrow}</p>
            <h2>{content.contact.title}</h2>
            <p>{content.contact.description}</p>
          </div>
          {content.contact.email ? (
            <a className="button button-light" href={`mailto:${content.contact.email}`}>
              {content.contact.action}<span aria-hidden="true">↗</span>
            </a>
          ) : (
            <p className="contact-missing">{content.contact.missing}</p>
          )}
        </div>
      </section>
    </>
  )
}

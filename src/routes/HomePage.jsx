import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import ServiceCard from '../components/ServiceCard'

export default function HomePage({ content }) {
  return (
    <>
      <section className="section-bg--page" id="top">
        <div className="hero section-wrap">
          <div className="hero-copy">
            <PageTitle eyebrow={content.hero.eyebrow} title={content.hero.title} />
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
          </div>
        </div>
      </section>

      <section className="section-bg--surface" id="services">
        <div className="section-wrap services-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{content.services.eyebrow}</p>
              <h2>{content.home.servicesTitle}</h2>
            </div>
            <p className="section-intro">{content.home.servicesIntro}</p>
          </div>
          <div className="service-grid">
            {content.services.items.slice(0, 4).map((service) => (
              <ServiceCard
                content={content}
                key={service.slug}
                service={service}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="about-section section-bg--alt" id="about">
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

      <section className="section-bg--page" id="contact">
        <div className="section-wrap contact-section">
          <div className="contact-card">
            <div>
              <p className="eyebrow">{content.contact.eyebrow}</p>
              <h2>{content.contact.title}</h2>
              <p>{content.contact.description}</p>
            </div>
            {content.contact.email ? (
              <a className="button button-light" href="/about">
                {content.contact.action}<span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="contact-missing">{content.contact.missing}</p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

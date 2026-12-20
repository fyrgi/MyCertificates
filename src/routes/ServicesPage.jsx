import { Link } from 'react-router-dom'
import { serviceImages } from '../data/serviceImages'
import './ServicePage.css'
export default function ServicesPage({ content }) {
  return (
    <>
      <section className="page-intro section-wrap">
        <p className="eyebrow"><span className="eyebrow-dot" />{content.services.pageEyebrow}</p>
        <h1>{content.services.pageTitle}</h1>
        <p className="page-lead">{content.services.pageIntro}</p>
      </section>

      <nav className="service-jump-nav section-wrap" aria-label={content.services.jumpLabel}>
        <span className="service-label">{content.services.jumpLabel}:</span>
        {content.services.items.map((service) => (
          <a href={`#${service.slug}`} key={service.slug}>{service.title}</a>
        ))}
      </nav>

      <div className="section-wrap service-detail-list">
        {content.services.items.map((service, index) => (
          <section className="service-detail-section" id={service.slug} key={service.slug}>
            <div className="service-detail-visual">
              <img src={serviceImages[index]} alt="" loading="lazy" />
            </div>
            <div className="service-detail-copy">
              <p className="eyebrow">{content.services.pageEyebrow}</p>
              <h2>{service.title}</h2>
              <p className="service-summary">{service.summary}</p>
              <h3>{content.services.detailsHeading}</h3>
              <p>{service.details}</p>
              <h3>{content.services.includedLabel}</h3>
              <ul className="detail-points">
                {service.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <Link className="inline-link" to="/#contact">
                {content.services.serviceAction}<span aria-hidden="true">↗</span>
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className="section-wrap page-end-cta">
        <div>
          <h2>{content.services.bottomTitle}</h2>
          <p>{content.services.bottomText}</p>
        </div>
        <Link className="button button-primary" to="/#contact">
          {content.services.serviceAction}<span aria-hidden="true">↗</span>
        </Link>
      </section>
      <p className="section-wrap page-note">{content.services.note}</p>
    </>
  )
}

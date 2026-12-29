import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { serviceImages } from '../data/serviceImages'
import './ServicePage.css'

export default function ServicesPage({ content }) {
  return (
    <>
      <section className="section-bg--page">
        <div className="services-page-intro section-wrap">
          <PageTitle eyebrow={content.services.pageEyebrow} title={content.services.pageTitle} />
          <p className="page-lead">{content.services.pageIntro}</p>
        </div>
      </section>

      <section className="section-bg--surface">
        <div className="section-wrap service-catalogue">
          {content.services.items.map((service) => (
            <article className="service-catalogue-card" id={service.slug} key={service.slug}>
              <div className={`service-catalogue-media${service.slug === 'mtd-income-tax' ? ' service-catalogue-media--illustration' : ''}`}>
                {service.slug === 'cis' ? (
                  <div className="service-cis-art" aria-hidden="true">
                    <svg viewBox="0 0 120 120" focusable="false">
                      <path d="M22 96h76M38 96V27h11v69M43 27h59M54 27l20 17h27M74 44v15M96 44v15M68 59h34M74 59v37M96 59v37M34 38h15M34 50h15M34 62h15M34 74h15" />
                      <path d="M98 22v22M91 22h14M101 44l-3 6h6z" />
                    </svg>
                  </div>
                ) : (
                  <img src={serviceImages[service.slug]} alt="" loading="lazy" />
                )}
              </div>
              <div className="service-catalogue-copy">
                <h2>{service.title}</h2>
                <p className="service-summary">{service.summary}</p>
                <Link className="inline-link" to="/about">
                  {content.services.serviceAction}<span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-bg--alt">
        <div className="section-wrap service-page-contact">
          <p>{content.services.bottomText}</p>
          <Link className="inline-link" to="/about">
            {content.services.bottomAction}<span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  )
}

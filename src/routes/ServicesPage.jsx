import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { serviceImages } from '../data/serviceImages'
import { publicAssetUrl } from '../utils/publicAssetUrl'
import './ServicePage.css'

const serviceSectionBackgrounds = ['section-bg--surface', 'section-bg--alt']

export default function ServicesPage({ content }) {
  const serviceRows = Array.from(
    { length: Math.ceil(content.services.items.length / 2) },
    (_, index) => content.services.items.slice(index * 2, index * 2 + 2),
  )

  return (
    <>
      <section className="section-bg--page">
        <div className="page-intro page-intro-grid section-wrap">
          <div>
            <PageTitle eyebrow={content.services.pageEyebrow} title={content.services.pageTitle} />
            <p className="page-lead">{content.services.pageIntro}</p>
          </div>
          <div className="page-hero-visual">
              <img className="page-hero-image page-hero-image--contain" src={publicAssetUrl('/images/woman-services.png')} alt={content.services.imageAlt} />
          </div>
        </div>
      </section>

      {serviceRows.map((row, index) => (
        <section
          className={`service-catalogue-section ${serviceSectionBackgrounds[index % serviceSectionBackgrounds.length]}`}
          key={row[0].slug}
        >
          <div className="section-wrap service-catalogue">
            {row.map((service) => (
              <article className="service-catalogue-card" id={service.slug} key={service.slug}>
                <div className="service-catalogue-media">
                  <img src={publicAssetUrl(serviceImages[service.slug])} alt="" loading="lazy" />
                </div>
                <div className="service-catalogue-copy">
                  <h2>{service.title}</h2>
                  <p className="service-summary">{service.summary}</p>
                  {(service.question || service.description) && (
                    <details className="service-catalogue-details">
                      <summary>
                        <span className="service-details-more">{content.services.showMore}</span>
                        <span className="service-details-less">{content.services.showLess}</span>
                      </summary>
                      <div className="service-catalogue-details-content">
                        {service.question && <h3 className="service-catalogue-question">{service.question}</h3>}
                        {service.description && <p className="service-catalogue-description">{service.description}</p>}
                        <button
                          className="service-details-collapse"
                          onClick={(event) => {
                            event.currentTarget.closest('details').open = false
                          }}
                          type="button"
                        >
                          {content.services.showLess}
                        </button>
                      </div>
                    </details>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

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

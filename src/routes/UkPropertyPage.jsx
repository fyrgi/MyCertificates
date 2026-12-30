import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { publicAssetUrl } from '../utils/publicAssetUrl'

export default function UkPropertyPage({ content }) {
  return (
    <>
      <section className="section-bg--page">
        <div className="page-intro page-intro-grid section-wrap">
          <div>
            <PageTitle eyebrow={content.ukProperty.eyebrow} title={content.ukProperty.title} />
            <p className="page-lead">{content.ukProperty.intro}</p>
          </div>
          <div className="page-hero-visual">
            <img className="page-hero-image page-hero-image--contain" src={publicAssetUrl('/images/woman-property.png')} alt={content.ukProperty.imageAlt} />
          </div>
        </div>
      </section>

      <section className="section-bg--surface">
        <div className="section-wrap property-sections">
          {content.ukProperty.sections.map((section, index) => (
            <article className="property-card" key={section.title}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
              <ul className="detail-points">
                {section.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-bg--alt">
        <div className="section-wrap page-end-cta">
          <div>
            <h2>{content.ukProperty.action}</h2>
            <p>{content.ukProperty.notice}</p>
          </div>
          <Link className="button button-primary" to="/#contact">
            {content.contact.action}<span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  )
}

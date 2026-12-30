import PageTitle from '../components/PageTitle'
import { publicAssetUrl } from '../utils/publicAssetUrl'
import './UkPropertyPage.css'

export default function UkPropertyPage({ content }) {
  return (
    <>
      <section className="uk-property-intro section-bg--page">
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

      <section className="uk-property-content section-bg--surface">
        <div className="section-wrap property-layout">
          <div className="property-sections">
            {content.ukProperty.sections.map((section) => (
              <article className="property-card" key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
                <ul className="detail-points">
                  {section.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <figure className="property-card property-card--image">
            <img
              src={publicAssetUrl('/images/loan-mortgage-hypothecary-credit-149873.png')}
              alt={content.ukProperty.contentImageAlt}
              loading="lazy"
            />
          </figure>
        </div>
      </section>
    </>
  )
}

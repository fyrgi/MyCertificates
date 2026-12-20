import { Link } from 'react-router-dom'

export default function UkPropertyPage({ content }) {
  return (
    <>
      <section className="page-intro page-intro-grid section-wrap">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" />{content.ukProperty.eyebrow}</p>
          <h1>{content.ukProperty.title}</h1>
          <p className="page-lead">{content.ukProperty.intro}</p>
        </div>
        <div className="property-visual">
          <img src="/images/folder-money.png" alt={content.ukProperty.imageAlt} />
        </div>
      </section>

      <section className="section-wrap property-sections">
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
      </section>

      <section className="section-wrap page-end-cta">
        <div>
          <h2>{content.ukProperty.action}</h2>
          <p>{content.ukProperty.notice}</p>
        </div>
        <Link className="button button-primary" to="/#contact">
          {content.contact.action}<span aria-hidden="true">↗</span>
        </Link>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { publicAssetUrl } from '../utils/publicAssetUrl'

export default function AboutPage({ content }) {
  return (
    <>
      <section className="section-bg--page">
        <div className="about-contact-hero section-wrap">
          <div className="about-contact-copy">
            <PageTitle eyebrow={content.about.pageEyebrow} title={content.about.contactHeading} />
            <div className="about-contact-details">
              <div className="about-contact-detail">
                <span>{content.about.emailLabel}</span>
                {content.contact.email ? (
                  <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
                ) : (
                  <p>{content.about.emailPlaceholder}</p>
                )}
              </div>
              <div className="about-contact-detail">
                <span>{content.about.phoneLabel}</span>
                <p>{content.contact.phone || content.about.phonePlaceholder}</p>
              </div>
              <div className="about-contact-detail">
                <span>{content.contact.otherWays}</span>
                <p>{content.contact.specifyOtherWays}</p>
              </div> 
              <div className="about-contact-detail">
                <span>{content.about.hoursTitle}</span>
                <p>{content.about.contactHours}</p>
              </div>
            </div>
            
            <div className="hero-note">
              <span className="note-rule" aria-hidden="true" />
              <p>{content.contact.tariff}</p>
            </div>
          </div>
          <div className="page-hero-visual">
            <img className="page-hero-image page-hero-image--cover" src={publicAssetUrl('/images/woman-contact.png')} alt={content.about.contactImageAlt} />
          </div>
        </div>
      </section>

      <section className="about-section about-route section-bg--surface">
        <div className="section-wrap about-layout">
          <div className="about-visual">
            <img src={publicAssetUrl('/images/bunch-of-things-gbp.png')} alt="" loading="lazy" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">{content.about.pageEyebrow}</p>
            <h2>{content.about.storyHeading}</h2>
            <p className="about-lead">{content.about.lead}</p>
            <p>{content.about.description}</p>
            <ul className="about-points">
              {content.about.points.map((point) => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}
            </ul>
            <Link className="inline-link" to="/services">{content.home.servicesTitle}<span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="faq-section section-bg--alt">
        <div className="section-wrap faq-layout">
          <div className="faq-intro">
            <p className="eyebrow">{content.faq.eyebrow}</p>
            <h2>{content.faq.title}</h2>
            <p>{content.faq.intro}</p>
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
    </>
  )
}

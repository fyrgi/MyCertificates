import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'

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
                <span>{content.about.whatsappLabel}</span>
                <p>{content.contact.whatsapp || content.about.whatsappPlaceholder}</p>
              </div>
              <div className="about-contact-detail">
                <span>{content.contact.otherWays}</span>
                <p>{content.about.contactHours}</p>
              </div> 
              <div className="about-contact-detail">
                <span>{content.about.hoursTitle}</span>
                <p>{content.about.contactHours}</p>
              </div>
            </div>
            <p>{content.contact.tariff}</p>
          </div>
          <div className="about-contact-image">
            <img src="/images/pexels-artempodrez-6779567.jpg" alt={content.about.contactImageAlt} />
          </div>
        </div>
      </section>

      <section className="about-section about-route section-bg--surface">
        <div className="section-wrap about-layout">
          <div className="about-visual">
            <img src="/images/bunch-of-things.png" alt="" loading="lazy" />
            <p className="visual-caption">{content.about.imageCaption}</p>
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
    </>
  )
}

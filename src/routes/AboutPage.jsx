import { Link } from 'react-router-dom'

export default function AboutPage({ content }) {
  return (
    <>
      <section className="page-intro section-wrap">
        <p className="eyebrow"><span className="eyebrow-dot" />{content.about.pageEyebrow}</p>
        <h1>{content.about.pageHeading}</h1>
        <p className="page-lead">{content.about.pageIntro}</p>
      </section>

      <section className="about-section about-route">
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
    </>
  )
}

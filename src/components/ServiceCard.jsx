import { Link } from 'react-router-dom'
import { serviceImages } from '../data/serviceImages'

export default function ServiceCard({ content, service, index }) {
  return (
    <article className="service-card">
      <div className="service-image-wrap">
        <img src={serviceImages[index]} alt="" loading="lazy" />
      </div>
      <div className="service-card-content">
        <h3>{service.title}</h3>
        <p>{service.summary}</p>
        <Link className="inline-link" to={`/services#${service.slug}`}>
          {content.services.openService}<span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}

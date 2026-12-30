import { Link } from 'react-router-dom'
import { homeServiceImages } from '../data/serviceImages'
import { publicAssetUrl } from '../utils/publicAssetUrl'

export default function ServiceCard({ content, service }) {
  return (
    <article className="service-card">
      <div className="service-image-wrap">
        <img src={publicAssetUrl(homeServiceImages[service.slug])} alt="" loading="lazy" />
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

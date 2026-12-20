import { Link } from 'react-router-dom'

export default function NotFoundPage({ content }) {
  return (
    <section className="page-intro not-found-page section-wrap">
      <p className="eyebrow">{content.pageTitles.notFound}</p>
      <h1>{content.pageTitles.notFound}</h1>
      <Link className="button button-primary" to="/">{content.nav.home}</Link>
    </section>
  )
}

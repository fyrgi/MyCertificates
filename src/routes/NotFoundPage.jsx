import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'

export default function NotFoundPage({ content }) {
  return (
    <section className="section-bg--page">
      <div className="page-intro not-found-page section-wrap">
        <PageTitle eyebrow={content.pageTitles.notFound} title={content.pageTitles.notFound} />
        <Link className="button button-primary" to="/">{content.nav.home}</Link>
      </div>
    </section>
  )
}

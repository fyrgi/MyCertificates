import { Link, NavLink } from 'react-router-dom'
import './Footer.css'

export default function Footer({ content }) {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <Link className="brand footer-brand" to="/" aria-label={content.brand}>
          <img src="/images/MC-gold.png" alt="" />
        </Link>
        <p>{content.footer.tagline}</p>
        <nav className="footer-nav" aria-label={content.navigationLabel}>
          <NavLink end to="/">{content.nav.home}</NavLink>
          <NavLink to="/services">{content.nav.services}</NavLink>
          <NavLink to="/uk-property">{content.nav.ukProperty}</NavLink>
          <NavLink to="/about">{content.nav.about}</NavLink>
        </nav>
        <small>© {new Date().getFullYear()} {content.brand}</small>
      </div>
    </footer>
  )
}

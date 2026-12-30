import { Link, NavLink } from 'react-router-dom'
import './Footer.css'

export default function Footer({ content }) {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <div className="footer-partners" role="group" aria-label="Professional partners and registrations">
          <img className="footer-partner-freeagent" src="/images/partner-freeagent.png" alt="FreeAgent partner" />
          <img className="footer-partner-badge" src="/images/freeagent-silver-partner-badge.png" alt="FreeAgent Silver Partner" />
          <img className="footer-partner-ico" src="/images/ICO_Registered-300x300.png" alt="Registered with the ICO" />
        </div>
        <div className="footer-content">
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
        </div>
        
        <div className="footer-notice">
          <p>Artwork Notice: Website illustrations are AI-generated and adjusted by our team based on conceptual references.
            We do not claim exclusive rights. For any queries or concerns, please reach out to info [at] mycertificates.co.uk.
          </p>
          <small>© {new Date().getFullYear()} {content.brand}</small>
        </div>

      </div>
    </footer>
  )
}

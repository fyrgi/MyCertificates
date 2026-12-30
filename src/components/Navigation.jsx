import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { publicAssetUrl } from '../utils/publicAssetUrl'
import './Navigation.css'

export default function Navigation({ content, language, setLanguage, theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <a className="skip-link" href="#main">{content.skipLink}</a>
      <header className="site-header">
        <Link className="brand" to="/" aria-label={content.brand}>
          <img src={publicAssetUrl('/images/MC-gold.png')} alt="" />
        </Link>
        <nav
          id="main-navigation"
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          aria-label={content.navigationLabel}
        >
          <NavLink end to="/">{content.nav.home}</NavLink>
          <NavLink to="/services">{content.nav.services}</NavLink>
          <NavLink to="/uk-property">{content.nav.ukProperty}</NavLink>
          <NavLink to="/about">{content.nav.about}</NavLink>
        </nav>
        <div className="header-actions">
          <button
            className="text-button language-button"
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'bg' : 'en')}
            aria-label={content.switchLanguage}
          >
            {content.languageSwitch}
          </button>
          <button
            className="theme-button"
            type="button"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={theme === 'light' ? content.enableDark : content.enableLight}
            aria-pressed={theme === 'dark'}
          >
            <span aria-hidden="true">{theme === 'light' ? '◐' : '☀'}</span>
            <span className="theme-button-label">{theme === 'light' ? content.darkTheme : content.lightTheme}</span>
          </button>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? content.closeMenu : content.openMenu}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="menu-toggle-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </header>
    </>
  )
}

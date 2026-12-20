import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import english from './locales/en.json'
import bulgarian from './locales/bg.json'
import AboutPage from './routes/AboutPage'
import HomePage from './routes/HomePage'
import NotFoundPage from './routes/NotFoundPage'
import ServicesPage from './routes/ServicesPage'
import UkPropertyPage from './routes/UkPropertyPage'
import './App.css'

const translations = { en: english, bg: bulgarian }

function RouteEffects({ content }) {
  const location = useLocation()

  useEffect(() => {
    const titles = {
      '/': content.pageTitles.home,
      '/services': content.pageTitles.services,
      '/uk-property': content.pageTitles.ukProperty,
      '/about': content.pageTitles.about,
    }
    document.title = `${titles[location.pathname] || content.pageTitles.notFound} | ${content.brand}`
  }, [content, location.pathname])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (location.hash) {
        document.getElementById(location.hash.slice(1))?.scrollIntoView()
      } else {
        window.scrollTo(0, 0)
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname, location.key])

  return null
}

function SiteHeader({ content, language, setLanguage, theme, setTheme }) {
  return (
    <>
      <a className="skip-link" href="#main">{content.skipLink}</a>
      <header className="site-header">
        <Link className="brand" to="/#top" aria-label={content.brand}>
          <img src="/images/MC-gold.png" alt="" />
        </Link>
        <nav className="main-nav" aria-label={content.navigationLabel}>
          <NavLink end to="/#top">{content.nav.home}</NavLink>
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
      </header>
    </>
  )
}

function SiteFooter({ content }) {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <Link className="brand footer-brand" to="/#top" aria-label={content.brand}>
          <img src="/images/MC-gold.png" alt="" />
        </Link>
        <p>{content.footer.tagline}</p>
        <nav className="footer-nav" aria-label={content.navigationLabel}>
          <NavLink end to="/#top">{content.nav.home}</NavLink>
          <NavLink to="/services">{content.nav.services}</NavLink>
          <NavLink to="/uk-property">{content.nav.ukProperty}</NavLink>
          <NavLink to="/about">{content.nav.about}</NavLink>
        </nav>
        <Link className="back-to-top" to="/#top">{content.footer.backToTop}<span aria-hidden="true">↑</span></Link>
        <small>© {new Date().getFullYear()} {content.brand}</small>
      </div>
    </footer>
  )
}

function RoutedSite({ content, language, setLanguage, theme, setTheme }) {
  return (
    <>
      <RouteEffects content={content} />
      <div className="site-shell">
        <SiteHeader
          content={content}
          language={language}
          setLanguage={setLanguage}
          theme={theme}
          setTheme={setTheme}
        />
        <main id="main">
          <Routes>
            <Route path="/" element={<HomePage content={content} />} />
            <Route path="/services" element={<ServicesPage content={content} />} />
            <Route path="/uk-property" element={<UkPropertyPage content={content} />} />
            <Route path="/about" element={<AboutPage content={content} />} />
            <Route path="*" element={<NotFoundPage content={content} />} />
          </Routes>
        </main>
        <SiteFooter content={content} />
      </div>
    </>
  )
}

function App() {
  const [language, setLanguage] = useState('en')
  const [theme, setTheme] = useState('light')
  const content = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dataset.theme = theme
  }, [language, theme])

  return (
    <BrowserRouter>
      <RoutedSite
        content={content}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />
    </BrowserRouter>
  )
}

export default App

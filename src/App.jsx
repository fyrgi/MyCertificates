import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import english from './locales/en.json'
import bulgarian from './locales/bg.json'
import Footer from './components/Footer'
import Navigation from './components/Navigation'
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
      const target = location.hash
        ? document.getElementById(location.hash.slice(1))
        : null

      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname, location.key])

  return null
}

function RoutedSite({ content, language, setLanguage, theme, setTheme }) {
  return (
    <>
      <RouteEffects content={content} />
      <div className="site-shell">
        <Navigation
          content={content}
          language={language}
          setLanguage={setLanguage}
          theme={theme}
          setTheme={setTheme}
        />
        <main id="main" className="site-main">
          <Routes>
            <Route path="/" element={<HomePage content={content} />} />
            <Route path="/services" element={<ServicesPage content={content} />} />
            <Route path="/uk-property" element={<UkPropertyPage content={content} />} />
            <Route path="/about" element={<AboutPage content={content} />} />
            <Route path="*" element={<NotFoundPage content={content} />} />
          </Routes>
        </main>
        <Footer content={content} />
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
    <BrowserRouter basename={import.meta.env.BASE_URL}>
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

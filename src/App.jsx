// Shell: language, router, keyboard. Pages are below.
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { CASES } from './data.js'
import { LangContext, loadLang, saveLang } from './lib/i18n.jsx'
import { useRoute } from './lib/router.js'
import { ORDER } from './lib/meta.js'
import { metaFor } from './lib/seo.js'
import Nav from './components/Nav.jsx'
import { scrollToEl, jumpTop } from './lib/scroll.js'
import Footer from './components/Footer.jsx'
import Consent from './components/Consent.jsx'
import { initAnalytics, page, track, setUserProps } from './lib/analytics.js'
import { startTracking } from './lib/tracking.js'
import Home from './pages/Home.jsx'
// case pages are a separate chunk: the home page doesn't download them
const Case = lazy(() => import('./pages/Case.jsx'))
const Privacy = lazy(() => import('./pages/Privacy.jsx'))

// `path` and `lang` are given when prerendering (no window); the browser reads its own.
export default function App({ path, lang: initialLang }) {
  // first render matches the prerendered HTML (English); the saved language follows right after
  const [lang, setLangState] = useState(initialLang || 'en')
  useEffect(() => { const l = loadLang(); if (l !== 'en') setLangState(l) }, [])
  const [route, navigate] = useRoute(path)

  const setLang = l => { if (l !== lang) track('Language Changed', { from: lang, to: l }); setLangState(l); saveLang(l) }

  useEffect(() => { document.documentElement.lang = lang; setUserProps({ lang }) }, [lang])

  // measurement starts after the page is up; nothing here blocks rendering
  useEffect(() => { initAnalytics() }, [])
  useEffect(() => startTracking(window.location.pathname), [route.view, route.id])
  useEffect(() => { page(window.location.pathname, { lang }) }, [route]) // eslint-disable-line react-hooks/exhaustive-deps

  // title, description, canonical and social tags follow the route (the first
  // load already has them from the prerendered HTML)
  useEffect(() => {
    const m = metaFor(route.view === 'case' ? '/work/' + route.id : route.view === 'privacy' ? '/privacy' : '/')
    document.title = m.title
    const set = (sel, attr, v) => document.querySelector(sel)?.setAttribute(attr, v)
    set('link[rel="canonical"]', 'href', m.url)
    set('meta[name="description"]', 'content', m.description)
    set('meta[property="og:title"]', 'content', m.title)
    set('meta[property="og:description"]', 'content', m.description)
    set('meta[property="og:url"]', 'content', m.url)
    set('meta[property="og:image"]', 'content', m.image)
  }, [route])

  // unknown /work/<id> → home, replacing the bad entry
  useEffect(() => {
    if (route.view === 'case' && !CASES.some(c => c.id === route.id)) navigate('/', { replace: true })
  }, [route, navigate])

  const openCase = useCallback(id => {
    if (!CASES.some(c => c.id === id)) return
    navigate('/work/' + id)
    jumpTop()
  }, [navigate])

  const openPrivacy = useCallback(() => { navigate('/privacy'); jumpTop() }, [navigate])
  const goHome = useCallback(() => { navigate('/'); jumpTop() }, [navigate])

  const jump = useCallback(id => {
    const go = () => scrollToEl(document.getElementById(id))
    if (route.view !== 'home') { navigate('/'); setTimeout(go, 60) } else go()
  }, [route.view, navigate])

  // keyboard on case pages: Esc back, ←/→ between cases
  useEffect(() => {
    const onKey = e => {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName) || document.querySelector('dialog[open]')) return
      if (route.view !== 'case') return
      const i = ORDER.indexOf(route.id)
      if (e.key === 'Escape') goHome()
      if (e.key === 'ArrowRight') openCase(ORDER[(i + 1) % ORDER.length])
      if (e.key === 'ArrowLeft') openCase(ORDER[(i - 1 + ORDER.length) % ORDER.length])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [route, goHome, openCase])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <a className="skip" href="#main">Skip to content</a>
      <Nav onHome={goHome} onJump={jump} />
      {route.view === 'home' && <Home onOpen={openCase} onJump={jump} />}
      {route.view === 'case' && <Suspense fallback={<main id="main" className="case" style={{ minHeight: '100vh' }} />}><Case key={route.id} id={route.id} onOpen={openCase} onHome={goHome} /></Suspense>}
      {route.view === 'privacy' && <Suspense fallback={<main id="main" className="legal" style={{ minHeight: '100vh' }} />}><Privacy onHome={goHome} /></Suspense>}
      <Footer onPrivacy={openPrivacy} />
      <Consent onPrivacy={openPrivacy} />
    </LangContext.Provider>
  )
}

// Shell: language, router, keyboard. Pages are below.
import { useCallback, useEffect } from 'react'
import { useState } from 'react'
import { CASES } from './data.js'
import { LangContext, loadLang, saveLang } from './lib/i18n.jsx'
import { useRoute } from './lib/router.js'
import { ORDER } from './lib/meta.js'
import { metaFor } from './lib/seo.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import XRay from './components/XRay.jsx'
import Cursor from './components/Cursor.jsx'
import Magnetic from './components/Magnetic.jsx'
import { startScroll, scrollToTarget, scrollTop } from './lib/scroll.js'
import Home from './pages/Home.jsx'
import Case from './pages/Case.jsx'

// `path` and `lang` are given when prerendering (no window); the browser reads its own.
export default function App({ path, lang: initialLang }) {
  const [lang, setLangState] = useState(() => initialLang || loadLang())
  const [route, navigate] = useRoute(path)

  const setLang = l => { setLangState(l); saveLang(l) }

  useEffect(() => { document.documentElement.lang = lang }, [lang])

  // one scroll loop for the whole site (Lenis smoothing unless reduced motion)
  useEffect(() => startScroll(), [])

  // title, description, canonical and social tags follow the route (the first
  // load already has them from the prerendered HTML)
  useEffect(() => {
    const m = metaFor(route.view === 'case' ? '/work/' + route.id : '/')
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
    scrollTop()
  }, [navigate])

  const goHome = useCallback(() => { navigate('/'); scrollTop() }, [navigate])

  const jump = useCallback(id => {
    const go = () => scrollToTarget(id)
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
      <Header onHome={goHome} onJump={jump} />
      {route.view === 'home'
        ? <Home onOpen={openCase} onJump={jump} />
        : <Case key={route.id} id={route.id} onOpen={openCase} onHome={goHome} />}
      <Footer />
      <XRay />
      <Magnetic />
      <Cursor />
    </LangContext.Provider>
  )
}

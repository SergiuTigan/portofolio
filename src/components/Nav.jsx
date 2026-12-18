import { useEffect, useRef, useState } from 'react'
import Logo from '../Logo.jsx'
import { useLang } from '../lib/i18n.jsx'
import { T } from '../data.js'
import { useFrame } from '../lib/hooks.jsx'
import { view, set } from '../lib/scroll.js'

export default function Nav({ onHome, onJump }) {
  const { L, lang, setLang } = useLang()
  const [menu, setMenu] = useState(false)
  const bar = useRef(null)
  const hdr = useRef(null)

  // reading progress, and the header slides away while scrolling down
  const st = useRef({ away: null, scrolled: null })
  useFrame(() => {
    if (!view.moved) return
    const h = view.docH - view.vh
    set(bar.current, 'transform', `scaleX(${(h > 0 ? view.y / h : 0).toFixed(4)})`)
    const el = hdr.current
    if (!el) return
    let away = st.current.away
    if (view.y > 240 && view.vel > 2 && !menu) away = true
    else if (view.vel < -2 || view.y < 240) away = false
    if (away !== st.current.away) { st.current.away = away; el.classList.toggle('away', away) }
    const sc = view.y > 8
    if (sc !== st.current.scrolled) { st.current.scrolled = sc; el.classList.toggle('scrolled', sc) }
  })

  useEffect(() => {
    if (!menu) return
    const key = e => { if (e.key === 'Escape') setMenu(false) }
    const tap = e => { if (!e.target.closest('.sheet, .menu-btn')) setMenu(false) }
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', tap)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', tap) }
  }, [menu])

  const links = [
    ['products', T('Products', 'Produse')],
    ['clients', T('Clients', 'Clienți')],
    ['about', T('About', 'Despre')],
    ['contact', T('Contact', 'Contact')],
  ]
  const go = id => { setMenu(false); onJump(id) }

  return (
    <>
      <div className="progress" ref={bar} aria-hidden />
      <header className="nav" ref={hdr}>
        <button className="brand" onClick={onHome} aria-label={L(T('Sergiu Țigan, home', 'Sergiu Țigan, acasă'))}>
          <Logo size={20} />
          <span>Sergiu Țigan</span>
        </button>
        <nav className="links" aria-label="Primary">
          {links.map(([id, label]) => <button key={id} data-track="Nav Clicked" data-label={id} onClick={() => go(id)}>{L(label)}</button>)}
        </nav>
        <div className="nav-r">
          <div className="seg" role="group" aria-label="Language">
            {['en', 'ro'].map(l => <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)} aria-pressed={lang === l}>{l.toUpperCase()}</button>)}
          </div>
          <a className="btn ink sm cv" href="/Sergiu_Tigan_CV.pdf" download="Sergiu_Tigan_CV.pdf">{L(T('Download CV', 'Descarcă CV'))}</a>
          <button className="menu-btn" onClick={() => setMenu(m => !m)} aria-expanded={menu} aria-controls="sheet">{L(T('Menu', 'Meniu'))}</button>
        </div>
        {menu && (
          <nav id="sheet" className="sheet" aria-label={L(T('Menu', 'Meniu'))}>
            {links.map(([id, label]) => <button key={id} data-track="Nav Clicked" data-label={id} onClick={() => go(id)}>{L(label)}</button>)}
            <a href="/Sergiu_Tigan_CV.pdf" download="Sergiu_Tigan_CV.pdf" onClick={() => setMenu(false)}>{L(T('Download CV', 'Descarcă CV'))}</a>
          </nav>
        )}
      </header>
    </>
  )
}

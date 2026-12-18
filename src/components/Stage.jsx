// Hero + the exploded stack. The text is real HTML (prerendered); the 3D scene
// loads after it and is driven by scroll through this tall, pinned section.
import { useEffect, useRef, useState } from 'react'
import { T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'
import { useFrame, useTracked, Count } from '../lib/hooks.jsx'
import { progress, near, range, reduced, set, view } from '../lib/scroll.js'
import Logo from '../Logo.jsx'

const STEPS = [
  [T('One backend.', 'Un singur backend.'), T('NestJS, Prisma and PostgreSQL hold all the logic: tenants, roles, stock, orders.', 'NestJS, Prisma și PostgreSQL țin toată logica: tenanți, roluri, stoc, comenzi.')],
  [T('Four thin clients.', 'Patru clienți subțiri.'), T('Web in Next.js, iOS in SwiftUI, Android in Compose, plus webhooks. All speak the same contract.', 'Web în Next.js, iOS în SwiftUI, Android în Compose și webhookuri. Toți vorbesc același contract.')],
  [T('One person, end to end.', 'Un singur om, cap-coadă.'), T('Designed, written, shipped and operated by me, for users who pay.', 'Proiectat, scris, lansat și operat de mine, pentru utilizatori care plătesc.')],
]

export default function Stage({ onJump }) {
  const { L } = useLang()
  const sec = useTracked(), canvas = useRef(null), labels = useRef(null), hero = useRef(null), cue = useRef(null), bar = useRef(null), spot = useRef(null)
  const steps = useRef([])
  const gl = useRef(null)
  const ptr = useRef({ x: 0, y: 0, moved: false })
  const shown = useRef(-2)
  const [ready, setReady] = useState(false)
  const [up, setUp] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setUp(true), 120)
    let alive = true
    // the scene comes after the words: load it once the page is idle
    const load = () => import('../lib/stage-gl.js').then(m => {
      if (!alive || !canvas.current) return
      try {
        const g = m.createStage({ canvas: canvas.current, labels: labels.current })
        g.ready.then(() => { if (!alive) return; gl.current = g; setReady(true) })
      } catch { /* no WebGL: the flat mark stays */ }
    })
    const idle = window.requestIdleCallback ? window.requestIdleCallback(load, { timeout: 1200 }) : setTimeout(load, 300)
    const mv = e => {
      ptr.current.x = e.clientX / window.innerWidth - 0.5
      ptr.current.y = e.clientY / window.innerHeight - 0.5
      ptr.current.moved = true
      // the glow follows the pointer on the compositor: a transform, no repaint
      if (spot.current) spot.current.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`
    }
    window.addEventListener('pointermove', mv, { passive: true })
    return () => {
      alive = false
      clearTimeout(t)
      window.cancelIdleCallback?.(idle)
      window.removeEventListener('pointermove', mv)
      gl.current?.dispose()
      gl.current = null
    }
  }, [])

  const lastP = useRef(-1)
  useFrame(t => {
    const el = sec.current
    if (!el || !near(el)) return
    const p = progress(el)
    const out = range(p, 0.03, 0.12)
    set(hero.current, 'opacity', (1 - out).toFixed(3))
    set(hero.current, 'transform', `translate3d(0,${(-out * 40).toFixed(1)}px,0)`)
    set(hero.current, 'pointerEvents', out > 0.5 ? 'none' : '')
    set(cue.current, 'opacity', (1 - out).toFixed(3))
    const s = p < 0.3 ? -1 : p < 0.52 ? 0 : p < 0.74 ? 1 : p < 0.92 ? 2 : -1
    if (s !== shown.current) {
      shown.current = s
      steps.current.forEach((n, i) => n?.classList.toggle('on', i === s))
    }
    if (bar.current) {
      set(bar.current, 'opacity', (range(p, 0.12, 0.2) * (1 - range(p, 0.94, 1))).toFixed(3))
      set(bar.current.firstChild, 'transform', `scaleX(${range(p, 0.12, 1).toFixed(4)})`)
    }
    // the GPU only works when something on screen changes: scroll, pointer,
    // the idle sway while the hero shows, or requests flowing through the stack
    const g = gl.current
    if (!g) return
    const live = !reduced() && (p < 0.12 || (p > 0.5 && p < 0.92))
    if (live || p !== lastP.current || ptr.current.moved || g.settling()) {
      g.render(t, p, ptr.current.x, ptr.current.y, reduced())
      lastP.current = p
      ptr.current.moved = false
    }
  })

  return (
    <section className="stage" id="top" ref={sec} aria-label={L(T('Introduction', 'Introducere'))}>
      <div className="pin">
        <div className="dots" aria-hidden /><div className="spot" ref={spot} aria-hidden />
        <canvas ref={canvas} className="gl" aria-hidden />
        {!ready && <div className="mark-flat" aria-hidden><Logo size={300} /></div>}
        <div className="labels" ref={labels} aria-hidden />
        <div className={'hero' + (up ? ' up' : '')} ref={hero}>
          <p className="who"><i aria-hidden />{L(T('Senior frontend engineer · Cluj-Napoca · open to remote contracts', 'Senior frontend engineer · Cluj-Napoca · disponibil pentru contracte remote'))}</p>
          <h1 className="rise">
            <span className="rl"><span>{L(T('I build whole products.', 'Construiesc produse întregi.'))}</span></span>
            <span className="rl"><span className="dim">{L(T('And keep them running.', 'Și le țin în viață.'))}</span></span>
          </h1>
          <div className="cta">
            <button className="btn ink" data-track="CTA Clicked" data-label="See the products" onClick={() => onJump('products')}>{L(T('See the products', 'Vezi produsele'))}</button>
            <a className="btn" href="/Sergiu_Tigan_CV.pdf" download="Sergiu_Tigan_CV.pdf">{L(T('Download CV', 'Descarcă CV'))}</a>
          </div>
          <dl className="proof">
            <div><dt><Count value="8+" /></dt><dd>{L(T('years of Angular for clients', 'ani de Angular la clienți'))}</dd></div>
            <div><dt><Count value="5" /></dt><dd>{L(T('products of my own', 'produse proprii'))}</dd></div>
            <div><dt><Count value="4" /></dt><dd>{L(T('platforms on one API', 'platforme pe un API'))}</dd></div>
          </dl>
        </div>
        <p className="cue mono" ref={cue} aria-hidden>{L(T('scroll · how it’s built', 'scroll · cum e făcut'))}</p>
        <div className="steps">
          {STEPS.map(([h, d], i) => (
            <div className="step" key={i} ref={n => { steps.current[i] = n }}>
              <p className="k mono">0{i + 1} / 03</p>
              <h2>{L(h)}</h2>
              <p className="d">{L(d)}</p>
            </div>
          ))}
        </div>
        <div className="sbar" ref={bar} aria-hidden><i /></div>
      </div>
    </section>
  )
}

// The home page's one scroll moment: a camera dolly through the real screens
// of the products. The intro lifts away, then each product comes forward out
// of depth, holds, and parts (browser left, phone right, the phone passing in
// front of the title) so the next one can come through.
import { useEffect, useRef } from 'react'
import { T } from '../data.js'
import { PRODUCTS } from '../products.js'
import { useLang } from '../lib/i18n.jsx'
import { drive, clamp, lerp, range, easeOut, smooth } from '../lib/scroll.js'
import { Frame, shotsFor } from './Shots.jsx'
import HeroMark from './HeroMark.jsx'

// 0.00–0.05  intro holds
// 0.05–0.15  intro lifts away, blurring
// 0.13–1.00  one window per product: approach (-0.5→0), hold (0→0.55), part (0.55→1.05)
const START = 0.13
const SPAN = 1 - START

const firstSentence = s => (s.match(/^.*?[.!?](\s|$)/) || [s])[0].trim()

export default function Film({ onOpen, onJump }) {
  const { L, lang } = useLang()
  const root = useRef(null)

  const staged = PRODUCTS.map(p => {
    const shots = shotsFor(p.id)
    const main = shots.find(s => s.hero === 'main') || shots.find(s => s.kind !== 'phone') || shots[0]
    const trio = main?.kind === 'phone' ? shots.filter(s => s.kind === 'phone' && s.hero).slice(0, 3) : null
    return { ...p, main, trio, side: trio ? null : shots.find(s => s.hero === 'side') }
  }).filter(p => p.main)
  const N = staged.length
  const W = SPAN / N

  useEffect(() => {
    const sec = root.current
    if (!sec) return
    const intro = sec.querySelector('.film-intro')
    const hud = sec.querySelector('.film-hud')
    const bar = sec.querySelector('.film-bar > i')
    const now = sec.querySelector('.film-now')
    const name = sec.querySelector('.film-name')
    const planes = [...sec.querySelectorAll('.film-plane')].map(el => ({
      el, main: el.querySelector('.fp-main'), side: el.querySelector('.fp-side'), title: el.querySelector('.fp-title'),
    }))
    let active = -2

    const style = (el, x, y, s, o, blur = 0) => {
      if (!el) return
      el.style.transform = `translate3d(${x}vw, ${y}svh, 0) scale(${s})`
      el.style.opacity = String(o)
      el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : ''
    }

    return drive(sec, p => {
      // the intro lifts away
      const out = smooth(range(p, 0.05, 0.15))
      intro.style.opacity = String(1 - out)
      intro.style.transform = `translate3d(0, ${-out * 10}svh, 0) scale(${lerp(1, 1.08, out)})`
      intro.style.filter = out > 0.01 ? `blur(${(out * 8).toFixed(1)}px)` : ''
      intro.style.pointerEvents = out > 0.5 ? 'none' : ''
      hud.style.opacity = String(range(p, 0.11, 0.16))

      let focus = -1
      planes.forEach((pl, i) => {
        const d = (p - (START + i * W)) / W
        const last = i === N - 1
        const come = easeOut(range(d, -0.5, 0))
        const part = last ? 0 : smooth(range(d, 0.55, 1.05))
        const vis = come * (1 - part)
        pl.el.style.visibility = vis < 0.005 ? 'hidden' : 'visible'
        if (vis < 0.005) return
        if (d >= -0.1 && d < 0.8) focus = i
        // far → near: the main screen settles from small and soft, then grows past the camera on its way left
        style(pl.main, -part * 38, lerp(8, 0, come), lerp(0.62, 1, come) + part * 0.35, vis, (1 - come) * 10)
        // the phone is nearer: it arrives later and leaves faster, across the title
        const phoneIn = easeOut(range(d, -0.35, 0.05))
        style(pl.side, part * 60, lerp(22, 0, phoneIn) - part * 6, lerp(0.8, 1, phoneIn) + part * 0.6, phoneIn * (1 - part), (1 - phoneIn) * 6)
        const tIn = easeOut(range(d, -0.15, 0.12))
        style(pl.title, 0, lerp(4, 0, tIn) - part * 6, 1, tIn * (1 - smooth(range(d, 0.45, 0.75))))
        pl.el.style.pointerEvents = focus === i ? 'auto' : 'none'
      })

      bar.style.transform = `scaleX(${range(p, START, 1)})`
      if (focus !== active) {
        active = focus
        const k = clamp(focus, 0, N - 1)
        now.textContent = String(k + 1).padStart(2, '0')
        name.textContent = staged[k].name
      }
    })
  }, [N, W, lang]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section ref={root} className="film" style={{ height: `${N * 100 + 160}svh` }} aria-labelledby="hero-h">
      <div className="film-pin">
        <div className="film-intro">
          <div className="wrap hero-top">
            <div className="hero-copy">
              <p className="hero-who">
                <img src="/me-96.webp" alt="" width="48" height="48" />
                <span>{L(T('Sergiu Țigan, senior frontend engineer in Cluj-Napoca. Available for remote contracts.', 'Sergiu Țigan, senior frontend engineer în Cluj-Napoca. Disponibil pentru contracte remote.'))}</span>
              </p>
              <h1 id="hero-h" className="hero-h">
                {lang === 'ro'
                  ? <><span>Frontend de meserie.</span> <span>Produse întregi din obișnuință.</span></>
                  : <><span>Frontend by trade.</span> <span>Whole products by habit.</span></>}
              </h1>
              <div className="hero-row">
                <p className="lead">{L(T(
                  'Eight years of Angular for automotive, banking and compliance teams. Alongside that I design, build and operate my own products — backend, web, iOS, Android, browser extensions — and keep them running for real users.',
                  'Opt ani de Angular pentru echipe din automotive, banking și conformitate. În paralel proiectez, construiesc și operez propriile produse — backend, web, iOS, Android, extensii de browser — și le țin în funcțiune pentru utilizatori reali.'
                ))}</p>
                <div className="hero-cta">
                  <button className="btn btn-signal" data-magnetic onClick={() => onJump('products')}><span>{L(T('Look at the products', 'Vezi produsele'))}</span></button>
                  <button className="btn btn-line" data-magnetic onClick={() => onJump('contact')}><span>{L(T('Hire me for a contract', 'Angajează-mă pe contract'))}</span></button>
                </div>
              </div>
            </div>
            <HeroMark />
          </div>
          <p className="film-cue" aria-hidden>{L(T('Scroll: five products, one camera', 'Scroll: cinci produse, o singură cameră'))}</p>
        </div>

        {staged.map((s, i) => (
          <article key={s.id} className="film-plane" data-product={s.id} aria-labelledby={'fp-' + s.id}>
            <div className={'fp-main fp-' + s.main.kind}>
              {s.trio
                ? <div className="fp-trio">{s.trio.map(t => <Frame key={t.src} shot={t} eager={i === 0} />)}</div>
                : <Frame shot={s.main} eager={i === 0} sizes="(max-width: 720px) 92vw, 1000px" />}
            </div>
            <div className="fp-title">
              <p className="fp-kind">{L(s.kind)}</p>
              <h2 id={'fp-' + s.id}>{s.name}</h2>
              <p className="fp-pitch">{firstSentence(L(s.pitch))}</p>
              <div className="fp-cta">
                {s.caseId
                  ? <button className="btn btn-signal btn-sm" data-magnetic onClick={() => onOpen(s.caseId)}><span>{L(T('Open the case study', 'Deschide studiul de caz'))}</span></button>
                  : <button className="btn btn-line btn-sm" data-magnetic onClick={() => onJump('p-' + s.id)}><span>{L(T('See the screens', 'Vezi ecranele'))}</span></button>}
              </div>
            </div>
            {s.side && <div className={'fp-side fp-' + s.side.kind}><Frame shot={s.side} eager={i === 0} /></div>}
          </article>
        ))}

        <div className="film-hud" aria-hidden>
          <span className="film-now">01</span><span className="soft">/ {String(N).padStart(2, '0')}</span>
          <span className="film-name">{staged[0]?.name}</span>
          <span className="film-bar"><i /></span>
        </div>
      </div>
    </section>
  )
}

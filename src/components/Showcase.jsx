// The five products, each with its own scroll moment:
// Zoom (the headline you fly through), Horae (a laptop that opens),
// Alfred (a sideways reel that leans with your speed), Job Check (words that
// light up), Dobby and Iron Pulse (cards that stack).
import { useRef } from 'react'
import { T } from '../data.js'
import { PRODUCTS } from '../products.js'
import SHOTS from '../shots.json'
import { useLang } from '../lib/i18n.jsx'
import { useFrame, Count, Rise } from '../lib/hooks.jsx'
import { progress, near, range, ease, smooth, lerp, clamp, motion, reduced } from '../lib/scroll.js'
import Logo from '../Logo.jsx'

const P = Object.fromEntries(PRODUCTS.map(p => [p.id, p]))
// smaller copies: web shots have -800, phones and panels -400
export const small = src => {
  const all = Object.values(SHOTS).flat()
  const s = all.find(x => x.src === src)
  if (!s) return src
  return src.replace(/\.webp$/, s.w >= 1600 ? '-800.webp' : s.w >= 600 ? '-400.webp' : '.webp')
}
const shot = (id, file) => SHOTS[id].find(s => s.src.endsWith('/' + file + '.webp'))

function CaseLink({ id, onOpen, children, className = 'btn' }) {
  return <a className={className} href={'/work/' + id} onClick={e => { e.preventDefault(); onOpen(id) }}>{children}</a>
}

function Figures({ p }) {
  const { L } = useLang()
  return (
    <dl className="figs">
      {p.figures.map(([n, l]) => <div key={L(l)}><dt><Count value={n} /></dt><dd>{L(l)}</dd></div>)}
    </dl>
  )
}

/* ── Five products: the headline grows past the camera, the cards land behind it ── */
export function Zoom({ onJump }) {
  const { L } = useLang()
  const sec = useRef(null), h = useRef(null), cards = useRef([])
  const covers = {
    horae: '/shots/horae/dashboard-800.webp', alfred: '/shots/alfred/ios-today-400.webp', jobcheck: '/shots/jobcheck/02-panel-verdict-detail-400.webp',
    dobby: '/shots/dobby/mobile-01-dashboard-400.webp', ironpulse: '/shots/ironpulse/ios-10-client-live-set-logging-400.webp',
  }
  useFrame(() => {
    const el = sec.current
    if (!el || !near(el)) return
    const p = progress(el)
    const z = range(p, 0.05, 0.55)
    h.current.style.transform = `scale(${1 + z ** 2.4 * 38})`
    h.current.style.opacity = String(1 - range(p, 0.38, 0.55))
    cards.current.forEach((c, i) => {
      if (!c) return
      const k = ease(range(p, 0.42 + i * 0.05, 0.72 + i * 0.05))
      c.style.opacity = String(k)
      c.style.transform = `translateY(${(1 - k) * 80}px) scale(${0.86 + k * 0.14}) rotateX(${(1 - k) * 25}deg)`
    })
  })
  return (
    <section className="zoom" id="products" ref={sec} aria-labelledby="zoom-h">
      <div className="pin">
        <div className="zt"><h2 id="zoom-h" ref={h}>{L(T('Five products', 'Cinci produse'))}<em>.</em></h2></div>
        <ul className="grid5">
          {PRODUCTS.map((p, i) => (
            <li key={p.id} ref={n => { cards.current[i] = n }} className="card">
              <button onClick={() => onJump('p-' + p.id)}>
                <span className="im"><img src={covers[p.id]} alt="" loading="lazy" decoding="async" /></span>
                <b>{p.name}</b>
                <span>{L(p.kind)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Horae: the lid opens, the screen scrolls through three views, the phone swings in ── */
export function Horae({ onOpen }) {
  const { L } = useLang()
  const p = P.horae
  const sec = useRef(null), lid = useRef(null), lap = useRef(null), ph = useRef(null), scr = useRef(null)
  const views = ['dashboard', 'production-calendar', 'stock'].map(f => shot('horae', f))
  useFrame(() => {
    const el = sec.current
    if (!el || !near(el)) return
    const q = progress(el)
    const open = ease(range(q, 0.02, 0.32))
    lid.current.style.transform = `rotateX(${lerp(-92, 0, open)}deg)`
    lap.current.style.transform = `rotateX(${lerp(28, 8, open)}deg) rotateY(${lerp(-18, -8, open)}deg) translateY(${lerp(10, 0, open)}%)`
    scr.current.style.transform = `translateY(${-smooth(range(q, 0.38, 0.9)) * (200 / 3)}%)`
    const sw = ease(range(q, 0.3, 0.55))
    ph.current.style.transform = `translate3d(${(1 - sw) * 60}vw,${(1 - sw) * -20}svh,0) rotateY(${(1 - sw) * -70}deg) rotateZ(${(1 - sw) * 12}deg)`
    ph.current.style.opacity = String(sw)
  })
  return (
    <section className="horae" id="p-horae" ref={sec} aria-labelledby="horae-h">
      <div className="pin">
        <div className="hz">
          <div className="ptext">
            <p className="k mono">01 · Horae · {L(p.status)}</p>
            <Rise id="horae-h" lines={[L(T('A pastry kitchen’s whole day,', 'Ziua unei cofetării,')), L(T('in one app.', 'într-o singură aplicație.'))]} />
            <p className="lede">{L(T('Recipes with recursive costing, production tasks, stock in lots, orders, deliveries and transfers between locations. Every tenant has its own brand and isolated data.', 'Rețete cu cost calculat recursiv, taskuri de producție, stoc pe loturi, comenzi, livrări și transferuri între locații. Fiecare tenant are brandul lui și date izolate.'))}</p>
            <Figures p={p} />
            <div className="row">
              <CaseLink id="horae" onOpen={onOpen} className="btn ink">{L(T('Case study', 'Studiul de caz'))}</CaseLink>
              <a className="btn" href={p.url} target="_blank" rel="noreferrer">horae.ca</a>
            </div>
          </div>
          <div className="scene3d" aria-hidden>
            <div className="lap" ref={lap}>
              <div className="lid" ref={lid}>
                <div className="front">
                  <div className="scr"><div className="scroller" ref={scr}>{views.map(v => <img key={v.src} src={small(v.src)} alt="" loading="lazy" decoding="async" />)}</div></div>
                  <div className="glare" />
                </div>
                <div className="back"><Logo size={60} /></div>
              </div>
              <div className="deck" />
              <div className="ph" ref={ph}><img src="/shots/horae/mobile-orders-400.webp" alt="" loading="lazy" decoding="async" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Alfred: a pinned sideways reel that leans with scroll speed ── */
export function Alfred({ onOpen }) {
  const { L } = useLang()
  const p = P.alfred
  const sec = useRef(null), track = useRef(null), ln = useRef(null), now = useRef(null)
  const slides = useRef([])
  const skew = useRef(0)
  const idx = useRef(-1)
  const views = ['web-chat', 'web-training', 'web-nutrition', 'web-goals', 'web-calendar'].map(f => shot('alfred', f))
  useFrame(() => {
    const el = sec.current
    if (!el || !near(el)) return
    const k = range(progress(el), 0.05, 0.95)
    const tr = track.current
    const travel = Math.max(0, tr.scrollWidth - window.innerWidth + window.innerWidth * 0.12)
    tr.style.transform = `translate3d(${-k * travel}px,0,0)`
    skew.current = lerp(skew.current, reduced() ? 0 : clamp(motion.vel * 0.25, -8, 8), 0.12)
    slides.current.forEach(s => { if (s) s.style.transform = `skewX(${-skew.current * 0.6}deg) rotate(${skew.current * 0.15}deg)` })
    ln.current.style.transform = `scaleX(${k})`
    const i = Math.min(views.length - 1, Math.floor(k * views.length))
    if (i !== idx.current) { idx.current = i; now.current.textContent = '0' + (i + 1) }
  })
  return (
    <section className="alfred" id="p-alfred" ref={sec} aria-labelledby="alfred-h">
      <div className="pin">
        <div className="ahead">
          <div>
            <p className="k mono">02 · Alfred · {L(p.status)}</p>
            <Rise id="alfred-h" lines={[L(T('An assistant that', 'Un asistent care')), L(T('actually does things.', 'chiar face lucruri.'))]} />
          </div>
          <div className="aside">
            <p>{L(T('A Claude agent that reads my data through 135 typed tools and acts on it. Sensitive fields are encrypted before they reach the database.', 'Un agent Claude care îmi citește datele prin 135 de tool-uri tipizate și acționează pe ele. Câmpurile sensibile sunt criptate înainte să ajungă în baza de date.'))}</p>
            <CaseLink id="alfred" onOpen={onOpen} className="btn sm">{L(T('Case study', 'Studiul de caz'))}</CaseLink>
          </div>
        </div>
        <div className="track" ref={track}>
          {views.map((v, i) => (
            <figure className="slide" key={v.src} ref={n => { slides.current[i] = n }}>
              <div className="f"><img src={small(v.src)} alt={L(v.cap)} loading="lazy" decoding="async" width="800" height="500" /></div>
              <figcaption>{L(v.cap)}</figcaption>
            </figure>
          ))}
        </div>
        <div className="count mono" aria-hidden><span ref={now}>01</span><span className="ln"><i ref={ln} /></span><span>0{views.length}</span></div>
      </div>
    </section>
  )
}

/* ── Job Check: the paragraph lights up word by word ── */
export function JobCheck({ onOpen }) {
  const { L, lang } = useLang()
  const sec = useRef(null), panel = useRef(null), words = useRef([])
  const text = L(T(
    'Reads a job post wherever you find it and answers one question: apply, maybe or skip. Hard filters first: location, remote rules, visa, language. Then it researches the company: reviews, funding, layoffs, salaries. A yes lands straight in Alfred’s pipeline.',
    'Citește un anunț oriunde îl găsești și răspunde la o singură întrebare: aplic, poate sau nu. Întâi filtrele dure: locație, remote, viză, limbă. Apoi cercetează compania: recenzii, finanțare, concedieri, salarii. Un da ajunge direct în pipeline-ul lui Alfred.'
  ))
  const hot = lang === 'ro' ? ['aplic,', 'poate', 'nu.', 'da'] : ['apply,', 'maybe', 'skip.', 'yes']
  const list = text.split(' ')
  useFrame(() => {
    const el = sec.current
    if (!el || !near(el)) return
    const q = progress(el)
    const n = reduced() ? list.length : Math.floor(range(q, 0.08, 0.85) * list.length)
    words.current.forEach((w, i) => { if (w) w.style.opacity = i < n ? '1' : '.16' })
    const r = ease(range(q, 0, 0.5))
    panel.current.style.transform = `perspective(900px) rotateY(${lerp(-35, -8, r)}deg) rotateX(${lerp(12, 4, r)}deg) translateY(${lerp(60, 0, r)}px)`
  })
  return (
    <section className="job" id="p-jobcheck" ref={sec} aria-labelledby="job-h">
      <div className="pin">
        <div>
          <p className="k mono" id="job-h">03 · Job Check · {L(P.jobcheck.kind)}</p>
          <p className="scrub">{list.map((w, i) => <span key={i} ref={n => { words.current[i] = n }} className={hot.includes(w) ? 'hot' : undefined}>{w} </span>)}</p>
          <CaseLink id="jobcheck" onOpen={onOpen} className="btn sm">{L(T('Case study', 'Studiul de caz'))}</CaseLink>
        </div>
        <div className="panel" ref={panel}><img src="/shots/jobcheck/02-panel-verdict-detail-400.webp" alt={L(shot('jobcheck', '02-panel-verdict-detail').cap)} loading="lazy" decoding="async" width="400" height="858" /></div>
      </div>
    </section>
  )
}

/* ── Dobby and Iron Pulse: cards that stack, the one below shrinks and dims ── */
export function More({ onOpen }) {
  const { L } = useLang()
  const cards = useRef([])
  const items = [
    { p: P.dobby, n: '04', h: T('Office lunch, without the spreadsheet.', 'Prânzul la birou, fără Excel.'),
      d: T('The caterer sends the menu as an Excel file. Dobby turns it into a week where you pick lunch, pass a meal to a colleague or claim theirs.', 'Firma de catering trimite meniul ca Excel. Dobby îl transformă într-o săptămână în care îți alegi prânzul, pasezi masa unui coleg sau o revendici pe a lui.'),
      v: <img className="wide" src="/shots/dobby/user-01-dashboard-current-week-800.webp" alt={L(shot('dobby', 'user-01-dashboard-current-week').cap)} loading="lazy" decoding="async" width="800" height="500" /> },
    { p: P.ironpulse, n: '05', h: T('The workout sheet, alive.', 'Foaia de antrenament, dar vie.'),
      d: T('The trainer prescribes programs and sees who has stalled. The client logs every set live in the gym, with or without signal.', 'Antrenorul prescrie programe și vede cine a stagnat. Clientul loghează fiecare serie live în sală, cu sau fără semnal.'),
      v: ['ios-01-trainer-dashboard-signals', 'ios-10-client-live-set-logging', 'ios-05-trainer-client-plateau-chart'].map(f => <img key={f} src={`/shots/ironpulse/${f}-400.webp`} alt={L(shot('ironpulse', f).cap)} loading="lazy" decoding="async" width="400" height="870" />) },
  ]
  useFrame(() => {
    cards.current.forEach((c, i) => {
      const nx = cards.current[i + 1]
      if (!c || !nx) return
      const a = c.getBoundingClientRect(), b = nx.getBoundingClientRect()
      const k = clamp(1 - (b.top - a.top) / Math.max(1, a.height))
      c.style.transform = `scale(${1 - k * 0.06})`
      c.style.setProperty('--dim', String(k * 0.35))
    })
  })
  return (
    <section className="more" aria-labelledby="more-h">
      <Rise id="more-h" lines={[L(T('And two more,', 'Și încă două,')), { text: L(T('used every day.', 'folosite zilnic.')), dim: true }]} />
      <div className="stack">
        {items.map(({ p, n, h, d, v }, i) => (
          <article className="sc" id={'p-' + p.id} key={p.id} style={{ '--i': i }} ref={el => { cards.current[i] = el }}>
            <div className="t">
              <p className="k mono">{n} · {p.name} · {L(p.status)}</p>
              <h3>{L(h)}</h3>
              <p className="lede">{L(d)}</p>
              <dl className="figs">{p.figures.slice(0, 2).map(([x, l]) => <div key={L(l)}><dt><Count value={x} /></dt><dd>{L(l)}</dd></div>)}</dl>
              <CaseLink id={p.id} onOpen={onOpen} className="btn sm">{L(T('Case study', 'Studiul de caz'))}</CaseLink>
            </div>
            <div className="v">{v}</div>
          </article>
        ))}
      </div>
    </section>
  )
}

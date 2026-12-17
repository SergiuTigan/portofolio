// Client work as a route that inks itself while the section is pinned: one leg
// per move, from the 2015 internship to today, a red rider on the line and the
// year counting up beside it. The chips underneath travel to a stop; client
// stops open their case study.
import { useEffect, useMemo, useRef } from 'react'
import { CASES, EARLIER, T } from '../data.js'
import { DOMAIN } from '../lib/meta.js'
import { useLang } from '../lib/i18n.jsx'
import { drive, clamp, range, easeOut, scrollToTarget } from '../lib/scroll.js'

const CLIENT_IDS = ['be', 'mtd', 'she', 'exadel', 'platform'] // oldest first
const WINDOW = [0.06, 0.92]
const VB = { w: 1200, h: 520 }

const yearOf = s => Number((String(s).match(/(19|20)\d\d/) || [2026])[0])

export default function Route({ onOpen, onJump }) {
  const { L, lang } = useLang()
  const root = useRef(null)

  const stops = useMemo(() => {
    const early = [...EARLIER].reverse().map(e => ({ key: L(e.client), name: L(e.client), period: L(e.period), note: L(e.note) }))
    const clients = CLIENT_IDS.map(id => CASES.find(c => c.id === id)).filter(Boolean)
      .map(c => ({ key: c.id, id: c.id, name: c.client, period: L(c.period), note: L(c.oneLiner), domain: L(DOMAIN[c.id]) }))
    const today = { key: 'own', own: true, name: L(T('My own products', 'Produsele mele')), period: L(T('2025 — present', '2025 — prezent')), note: L(T('Horae, Alfred, Job Check, Dobby and Iron Pulse: designed, built and operated end to end, next to the contract work.', 'Horae, Alfred, Job Check, Dobby și Iron Pulse: proiectate, construite și operate cap-coadă, în paralel cu munca pe contract.')) }
    return [...early, ...clients, today].map(s => ({ ...s, year: yearOf(s.period) }))
  }, [L])

  const pts = useMemo(() => stops.map((_, i) => {
    const x = 70 + (i * (VB.w - 140)) / (stops.length - 1)
    const y = VB.h / 2 + Math.sin(i * 1.05 + 0.4) * (VB.h * 0.3)
    return [Math.round(x), Math.round(y)]
  }), [stops])

  const legs = useMemo(() => pts.slice(1).map(([x1, y1], i) => {
    const [x0, y0] = pts[i]
    const mx = (x0 + x1) / 2
    return `M${x0} ${y0} C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`
  }), [pts])

  useEffect(() => {
    const sec = root.current
    if (!sec) return
    const paths = [...sec.querySelectorAll('.rt-legs path')]
    const dots = [...sec.querySelectorAll('.rt-dot')]
    const rider = sec.querySelector('.rt-rider')
    const year = sec.querySelector('.rt-year')
    const card = sec.querySelector('.rt-card')
    const chips = [...sec.querySelectorAll('.rt-chip')]
    const rail = sec.querySelector('.rt-chips')
    const pill = sec.querySelector('.rt-pill')
    let current = -1

    const show = i => {
      const s = stops[i]
      card.querySelector('.rt-period').textContent = s.period
      card.querySelector('.rt-name').textContent = s.name
      card.querySelector('.rt-note').textContent = s.note
      card.querySelector('.rt-domain').textContent = s.domain || ''
      card.dataset.kind = s.id ? 'client' : s.own ? 'own' : 'early'
      card.dataset.stop = String(i)
      chips.forEach((c, n) => c.setAttribute('aria-current', n === i ? 'step' : 'false'))
      // tab pill glide: the leading edge moves first, the trailing edge catches up
      const c = chips[i]?.parentElement
      if (c && pill) {
        const fwd = i >= current
        pill.style.setProperty('--lead', fwd ? '0.22s' : '0.42s')
        pill.style.setProperty('--trail', fwd ? '0.42s' : '0.22s')
        pill.style.left = c.offsetLeft + 'px'
        pill.style.width = c.offsetWidth + 'px'
        rail.scrollTo({ left: c.offsetLeft - rail.clientWidth / 2 + c.offsetWidth / 2, behavior: 'smooth' })
      }
    }

    return drive(sec, p => {
      const u = range(p, ...WINDOW) * paths.length
      const at = clamp(Math.floor(u), 0, stops.length - 1)
      paths.forEach((path, i) => {
        const k = easeOut(clamp(u - i))
        path.style.strokeDashoffset = String(1 - k)
        if (i === Math.min(at, paths.length - 1)) {
          const pt = path.getPointAtLength(path.getTotalLength() * k)
          rider.setAttribute('transform', `translate(${pt.x} ${pt.y})`)
          const y0 = stops[i].year, y1 = stops[i + 1].year
          year.textContent = String(Math.round(y0 + (y1 - y0) * k))
        }
      })
      dots.forEach((d, i) => d.classList.toggle('on', i <= at))
      if (at !== current) { show(at); current = at }
    })
  }, [stops, lang])

  // a chip travels the camera to its stop
  const travel = i => {
    const sec = root.current
    const vh = window.innerHeight
    const p = WINDOW[0] + (i / (stops.length - 1)) * (WINDOW[1] - WINDOW[0]) + 0.004
    const top = sec.getBoundingClientRect().top + window.scrollY
    scrollToTarget(top + p * (sec.offsetHeight - vh), { offset: 0 })
  }

  const open = () => {
    const s = stops[Number(root.current.querySelector('.rt-card').dataset.stop || 0)]
    if (s.id) onOpen(s.id)
    else if (s.own) onJump('products')
  }

  return (
    <section id="clients" ref={root} className="route" style={{ height: `${stops.length * 70 + 100}svh` }} aria-labelledby="clients-h">
      <div className="route-pin">
        <div className="wrap route-head">
          <div>
            <h2 id="clients-h">{L(T('Eleven years, one line', 'Unsprezece ani, o singură linie'))}</h2>
            <p className="lead">{L(T('From an SAP internship to owning frontends for regulated industries. Names are anonymised where a contract asks for it.', 'De la un internship SAP la frontenduri pentru industrii reglementate. Numele sunt anonimizate acolo unde contractul o cere.'))}</p>
          </div>
          <p className="rt-readout" aria-live="off"><span className="rt-year">{stops[0]?.year}</span></p>
        </div>

        <div className="wrap route-stage">
          <svg className="rt-map" viewBox={`0 0 ${VB.w} ${VB.h}`} role="img" aria-label={L(T('The career route, drawn stop by stop.', 'Traseul carierei, desenat oprire cu oprire.'))}>
            <g className="rt-ghost">{legs.map((d, i) => <path key={i} d={d} />)}</g>
            <g className="rt-legs">{legs.map((d, i) => <path key={i} d={d} pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />)}</g>
            {pts.map(([x, y], i) => (
              <g key={i} className={'rt-dot' + (stops[i].id ? ' client' : '')} transform={`translate(${x} ${y})`}>
                <circle r={stops[i].id || stops[i].own ? 9 : 6} />
                <text y={y > VB.h / 2 ? 34 : -22} textAnchor="middle">{stops[i].year}</text>
              </g>
            ))}
            <g className="rt-rider" transform={`translate(${pts[0]?.[0]} ${pts[0]?.[1]})`}><circle r="18" className="halo" /><circle r="7" /></g>
          </svg>

          <div className="rt-card" aria-live="polite" data-stop="0">
            <p className="rt-period mono">{stops[0]?.period}</p>
            <h3 className="rt-name">{stops[0]?.name}</h3>
            <p className="rt-note">{stops[0]?.note}</p>
            <p className="rt-domain soft" />
            <button className="btn btn-signal btn-sm rt-open" data-magnetic onClick={open}><span>{L(T('Open the case study', 'Deschide studiul de caz'))}</span></button>
            <button className="btn btn-line btn-sm rt-own" data-magnetic onClick={open}><span>{L(T('Back to the products', 'Înapoi la produse'))}</span></button>
          </div>
        </div>

        <div className="wrap">
          <ol className="rt-chips scroll" aria-label={L(T('Stops', 'Opriri'))}>
            <span className="rt-pill" aria-hidden />
            {stops.map((s, i) => (
              <li key={s.key} data-case={s.id}>
                <button className={'rt-chip' + (s.id ? ' cl-row' : '')} onClick={() => travel(i)}>
                  <span className="mono">{s.year}</span> {s.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

// Client work as one pinned stretch: a big year counts up as you scroll and
// the client under it changes; a red line draws itself across the years.
import { useRef, useState } from 'react'
import { CASES, EARLIER, T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'
import { useFrame, useTracked } from '../lib/hooks.jsx'
import { progress, near, range, set, view } from '../lib/scroll.js'

const year = p => +(String(p.en ?? p).match(/(19|20)\d\d/) || [0])[0]
const ROLE = {
  'Draexlmaier Group — Germany': T('Backend intern', 'Intern backend'),
  'msg systems Romania': T('Junior frontend', 'Frontend junior'),
  'P4B Group': T('Frontend lead', 'Frontend lead'),
  'Fabrit Global': T('Frontend developer', 'Frontend developer'),
  'Wirtek Romania': T('Frontend lead', 'Frontend lead'),
}

export const STOPS = [
  ...EARLIER.map(e => ({ y: year(e.period), period: e.period, name: e.client, role: ROLE[e.client.en ?? e.client] || T('Frontend', 'Frontend'), note: e.note })),
  ...['be', 'she', 'mtd', 'exadel', 'platform'].map(id => CASES.find(c => c.id === id)).map(c => ({ y: year(c.period), period: c.period, name: c.client, role: T('Senior frontend', 'Senior frontend'), note: c.oneLiner, sector: c.sector, id: c.id })),
  { y: 2026, period: T('2025 — today', '2025 — azi'), name: 'Horae, Alfred, Job Check, Dobby, Iron Pulse', role: T('Own products', 'Produse proprii'), note: T('Five products built and run end to end, alongside contract work.', 'Cinci produse construite și operate cap-coadă, în paralel cu munca pe contract.') },
].sort((a, b) => a.y - b.y)

export default function Timeline({ onOpen }) {
  const { L } = useLang()
  const sec = useTracked(), ink = useRef(null), now = useRef(null)
  const [i, setI] = useState(0)
  const cur = useRef(0)
  useFrame(() => {
    const el = sec.current
    if (!view.moved || !el || !near(el)) return
    const k = range(progress(el), 0.04, 0.94)
    set(ink.current, 'transform', `scaleX(${k.toFixed(4)})`)
    const n = Math.round(k * (STOPS.length - 1))
    if (n !== cur.current) {
      cur.current = n
      setI(n)
      now.current?.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.23,1,.32,1)' })
    }
  })
  const s = STOPS[i]
  const first = STOPS[0].y, last = STOPS[STOPS.length - 1].y
  return (
    <section className="time" id="clients" ref={sec} aria-labelledby="time-h">
      <div className="pin">
        <div>
          <p className="k mono" id="time-h">{L(T('Client work', 'Proiecte client'))} · {first} — {L(T('today', 'azi'))}</p>
          <div className="year num" aria-hidden>{s.y}</div>
          <p className="yrole">{L(s.role)}</p>
        </div>
        <div className="tnow" ref={now}>
          <div className="tname">
            <b>{L(s.name)}</b>
            <span className="mono">{L(s.period)}{s.sector ? ' · ' + L(s.sector) : ''}</span>
          </div>
          <p>{L(s.note)}</p>
          {s.id && <a className="btn sm" href={'/work/' + s.id} onClick={e => { e.preventDefault(); onOpen(s.id) }}>{L(T('Case study with a working demo', 'Studiu de caz cu demo funcțional'))}</a>}
        </div>
        <div className="tl" aria-hidden>
          <div className="base"><i ref={ink} /></div>
          {STOPS.map((x, n) => <span key={n} className={'tick' + (n <= i ? ' on' : '')} style={{ left: (n / (STOPS.length - 1)) * 100 + '%' }}><em>{x.y}</em></span>)}
        </div>
        <p className="sr">{first} — {last}</p>
      </div>
      {/* the full list, for screen readers and search engines */}
      <ol className="sr">
        {STOPS.map((x, n) => (
          <li key={n}>
            {L(x.period)}: {L(x.name)}, {L(x.role)}. {L(x.note)} {x.id && <a href={'/work/' + x.id}>{L(T('Case study', 'Studiul de caz'))}</a>}
          </li>
        ))}
      </ol>
    </section>
  )
}

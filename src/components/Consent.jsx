// The consent question: one small card, equal-weight buttons, no dark patterns.
// Shown only when there is something to consent to and the browser hasn't
// already said no (GPC / DNT).
import { useEffect, useState } from 'react'
import { T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'
import { needsAsking, setConsent } from '../lib/analytics.js'

export default function Consent({ onPrivacy }) {
  const { L } = useLang()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    // wait until the visitor has seen the page; never cover the hero on arrival
    const t = setTimeout(() => setOpen(needsAsking()), 2500)
    const on = () => setOpen(false)
    window.addEventListener('consent-change', on)
    return () => { clearTimeout(t); window.removeEventListener('consent-change', on) }
  }, [])
  if (!open) return null
  return (
    <div className="consent" role="dialog" aria-modal="false" aria-labelledby="consent-h">
      <p id="consent-h"><b>{L(T('May I measure how the site is used?', 'Pot măsura cum e folosit site-ul?'))}</b></p>
      <p className="soft">{L(T('Anonymous product analytics (Amplitude) and masked session replays, to see what works. Errors and speed are measured either way, without cookies.', 'Analiză de produs anonimă (Amplitude) și reluări de sesiune mascate, ca să văd ce funcționează. Erorile și viteza se măsoară oricum, fără cookie-uri.'))} <a href="/privacy" onClick={e => { e.preventDefault(); onPrivacy() }}>{L(T('Details', 'Detalii'))}</a></p>
      <div className="row">
        <button className="btn sm" onClick={() => setConsent('denied')}>{L(T('No, thanks', 'Nu, mulțumesc'))}</button>
        <button className="btn sm ink" onClick={() => setConsent('granted')}>{L(T('Allow', 'Permit'))}</button>
      </div>
    </div>
  )
}

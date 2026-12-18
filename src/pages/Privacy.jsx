import { T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'
import { consent, setConsent } from '../lib/analytics.js'
import { useEffect, useState } from 'react'

const S = [
  [T('Who is responsible', 'Cine răspunde'), T(
    'Next Level Tech SRL (Sergiu-Marian Țigan), Cluj-Napoca, Romania. Write to sergiu@tigan.dev about anything on this page.',
    'Next Level Tech SRL (Sergiu-Marian Țigan), Cluj-Napoca, România. Scrie la sergiu@tigan.dev pentru orice de pe această pagină.')],
  [T('Always on: performance and errors', 'Mereu activ: performanță și erori'), T(
    'Datadog Real User Monitoring measures how fast pages load and scroll, and records JavaScript errors, so I can fix what breaks. It keeps its session in memory only: no cookie, nothing stored on your device, a new session on every visit. It sees your browser, device type, approximate location from your IP address and the pages you open. Legal basis: legitimate interest in a working site (GDPR art. 6(1)(f)).',
    'Datadog Real User Monitoring măsoară cât de repede se încarcă și se derulează paginile și înregistrează erorile JavaScript, ca să repar ce se strică. Își ține sesiunea doar în memorie: niciun cookie, nimic salvat pe dispozitivul tău, o sesiune nouă la fiecare vizită. Vede browserul, tipul de dispozitiv, locația aproximativă din adresa IP și paginile deschise. Temei legal: interes legitim pentru un site funcțional (GDPR art. 6(1)(f)).')],
  [T('Only if you agree: product analytics and replays', 'Doar cu acordul tău: analiză de produs și reluări'), T(
    'With your consent, Amplitude stores an anonymous ID in your browser and records what you do here — pages, sections reached, scroll depth, which case studies you open, CV downloads, the contact form being sent (never its contents) — and where you came from (referrer and UTM tags). Your IP address is not stored. Datadog also records a replay of the session with every form field masked. Legal basis: consent (GDPR art. 6(1)(a)), which you can withdraw below at any time.',
    'Cu acordul tău, Amplitude salvează un ID anonim în browser și înregistrează ce faci aici — pagini, secțiuni la care ajungi, cât derulezi, ce studii de caz deschizi, descărcări de CV, trimiterea formularului de contact (niciodată conținutul lui) — și de unde ai venit (referrer și etichete UTM). Adresa IP nu se salvează. Datadog înregistrează și o reluare a sesiunii, cu toate câmpurile de formular mascate. Temei legal: consimțământ (GDPR art. 6(1)(a)), pe care îl poți retrage oricând mai jos.')],
  [T('The contact form', 'Formularul de contact'), T(
    'What you send through the form reaches my inbox by email (Resend) and is used only to answer you. I delete it when the conversation no longer needs it.',
    'Ce trimiți prin formular ajunge în inboxul meu pe email (Resend) și e folosit doar ca să-ți răspund. Îl șterg când conversația nu mai are nevoie de el.')],
  [T('Where data goes and for how long', 'Unde ajung datele și cât timp'), T(
    'Datadog (EU region) keeps monitoring data for 30 days, replays for 30 days. Amplitude keeps analytics events for up to 12 months. Both are processors under data processing agreements. The site itself keeps nothing about you beyond standard server logs.',
    'Datadog (regiunea UE) păstrează datele de monitorizare 30 de zile, reluările 30 de zile. Amplitude păstrează evenimentele de analiză cel mult 12 luni. Amândoi sunt împuterniciți, cu acorduri de prelucrare a datelor. Site-ul nu păstrează nimic despre tine în afara logurilor standard de server.')],
  [T('Your rights', 'Drepturile tale'), T(
    'You can ask to see, correct or delete data about you, object to its use, or complain to the Romanian authority (ANSPDCP, dataprotection.ro). Browsers that send Global Privacy Control or Do Not Track are treated as a no to analytics.',
    'Poți cere să vezi, să corectezi sau să ștergi datele despre tine, te poți opune folosirii lor sau poți depune o plângere la ANSPDCP (dataprotection.ro). Browserele care trimit Global Privacy Control sau Do Not Track sunt tratate ca un „nu” la analiză.')],
]

export default function Privacy({ onHome }) {
  const { L } = useLang()
  const [c, setC] = useState(null)
  useEffect(() => {
    setC(consent())
    const on = e => setC(e.detail)
    window.addEventListener('consent-change', on)
    return () => window.removeEventListener('consent-change', on)
  }, [])
  return (
    <main id="main" className="legal">
      <div className="wrap narrow">
        <button className="back" onClick={onHome}>{L(T('Back to the site', 'Înapoi la site'))}</button>
        <p className="k mono">{L(T('Privacy · updated 18 December 2026', 'Confidențialitate · actualizat 18 decembrie 2026'))}</p>
        <h1>{L(T('What this site measures, and why', 'Ce măsoară acest site și de ce'))}</h1>
        {S.map(([h, b]) => <section key={L(h)}><h2>{L(h)}</h2><p>{L(b)}</p></section>)}
        <section className="choice">
          <h2>{L(T('Your choice', 'Alegerea ta'))}</h2>
          <p className="soft">{c === 'granted' ? L(T('You allowed product analytics.', 'Ai permis analiza de produs.')) : c === 'denied' ? L(T('You declined product analytics.', 'Ai refuzat analiza de produs.')) : L(T('You haven’t chosen yet.', 'Încă n-ai ales.'))}</p>
          <div className="row">
            <button className={'btn' + (c === 'granted' ? ' ink' : '')} onClick={() => setConsent('granted')} aria-pressed={c === 'granted'}>{L(T('Allow analytics', 'Permit analiza'))}</button>
            <button className={'btn' + (c === 'denied' ? ' ink' : '')} onClick={() => setConsent('denied')} aria-pressed={c === 'denied'}>{L(T('Decline', 'Refuz'))}</button>
          </div>
        </section>
      </div>
    </main>
  )
}

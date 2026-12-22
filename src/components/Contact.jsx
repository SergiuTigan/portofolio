import { useRef, useState } from 'react'
import { track, reportError } from '../lib/analytics.js'
import { T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'

export default function Contact() {
  const { L } = useLang()
  const [state, setState] = useState('idle') // idle | sending | sent | error

  const types = [
    T('Contract: own the frontend', 'Contract: răspund de frontend'),
    T('Contract: join a feature team', 'Contract: membru într-o echipă'),
    T('Architecture review or a second opinion', 'Review de arhitectură sau a doua opinie'),
    T('A product built end to end', 'Un produs construit cap-coadă'),
    T('Something else', 'Altceva'),
  ]

  const started = useRef(false)

  const onSubmit = async e => {
    e.preventDefault()
    const f = e.target
    setState('sending')
    try {
      const r = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: f.elements.name.value, email: f.elements.email.value, engagement: f.elements.engagement.value, message: f.elements.message.value, website: f.elements.website.value }),
      })
      if (!r.ok) throw new Error('send_failed ' + r.status)
      setState('sent')
      track('Contact Form Submitted', { engagement: f.elements.engagement.value, result: 'sent' })
    } catch (err) {
      setState('error')
      track('Contact Form Submitted', { engagement: f.elements.engagement.value, result: 'error' })
      reportError(err, { where: 'contact-form' })
    }
  }

  return (
    <section id="contact" className="chapter split" aria-labelledby="contact-h">
      <div className="c-head">
        <h2 id="contact-h">{L(T('Let’s talk', 'Hai să vorbim'))}</h2>
        <p className="lede">{L(T('Write a few lines. I answer within a day.', 'Scrie câteva rânduri. Răspund într-o zi.'))}</p>
        <a href="mailto:sergiu@tigan.dev">sergiu@tigan.dev</a>
        <a href="tel:+40740014666">+40 740 014 666</a>
      </div>
      <div className="c-form">
          {state !== 'sent' ? (
            <form className="form" onSubmit={onSubmit} onFocus={() => { if (!started.current) { started.current = true; track('Contact Form Started') } }}>
              <div className="two">
                <label className="field">{L(T('Name', 'Nume'))}<input className="input" name="name" required maxLength={120} placeholder={L(T('Your name', 'Numele tău'))} autoComplete="name" /></label>
                <label className="field">Email<input className="input" name="email" type="email" required maxLength={200} placeholder="you@company.com" autoComplete="email" /></label>
              </div>
              <label className="field">{L(T('Engagement', 'Tip de colaborare'))}
                <select className="input" name="engagement">{types.map(o => <option key={L(o)}>{L(o)}</option>)}</select>
              </label>
              <label className="field">{L(T("What's the project?", 'Despre ce e proiectul?'))}
                <textarea className="input" name="message" rows="4" required maxLength={4000} placeholder={L(T('A few lines are enough.', 'Câteva rânduri sunt de ajuns.'))} />
              </label>
              <input name="website" type="text" tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} aria-hidden="true" />
              <div className="row">
                <button className="btn ink" type="submit" disabled={state === 'sending'}>{state === 'sending' ? L(T('Sending…', 'Se trimite…')) : L(T('Send message', 'Trimite mesajul'))}</button>
                {state === 'error' && <span className="form-error">{L(T('The message did not send. Email me directly at sergiu@tigan.dev.', 'Mesajul nu s-a trimis. Scrie-mi direct la sergiu@tigan.dev.'))}</span>}
              </div>
            </form>
          ) : (
            <div className="sent" role="status">
              
              <h4>{L(T('Message sent', 'Mesaj trimis'))}</h4>
              <p className="soft">{L(T('Thanks — it landed in my inbox. I answer within a day.', 'Mulțumesc — a ajuns în inboxul meu. Răspund într-o zi.'))}</p>
              <button className="btn sm" onClick={() => setState('idle')}>{L(T('Send another', 'Trimite altul'))}</button>
            </div>
          )}
      </div>
    </section>
  )
}

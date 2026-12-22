import { T, CASES, EARLIER } from '../data.js'
import { PRODUCTS } from '../products.js'
import { useLang } from '../lib/i18n.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import Monogram from '../components/Monogram.jsx'

const clients = CASES.filter(c => !PRODUCTS.some(p => p.caseId === c.id))
const covers = {
  horae: ['dashboard', 'mobile-orders'],
  alfred: ['web-home-dark', 'ios-today'],
}

function CaseLink({ id, onOpen, children, ...props }) {
  return (
    <a {...props} href={'/work/' + id} onClick={e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      onOpen(id)
    }}>
      {children}
      <span className="arrow" aria-hidden>↗</span>
    </a>
  )
}

export default function Home({ onOpen, onJump }) {
  const { L } = useLang()
  return (
    <main id="main" className="portfolio wrap">
      <section id="top" className="intro" aria-labelledby="name">
        <div>
          <p className="eyebrow">Senior frontend engineer</p>
          <h1 id="name">Sergiu <em>Țigan</em></h1>
          <p className="bio">{L(T(
            'I build Angular applications for banks and automotive teams. I also run my own products, including the software behind a pastry kitchen.',
            'Dezvolt aplicații în Angular pentru bănci și echipe din industria auto. Am și produse proprii, inclusiv aplicația care ține în mișcare un laborator de cofetărie.'
          ))}</p>
          <div className="actions">
            <button className="btn ink" data-track="CTA Clicked" data-label="Contact" onClick={() => onJump('contact')}>{L(T('Get in touch', 'Scrie-mi'))} <span aria-hidden>↘</span></button>
            <button className="text-link" data-track="CTA Clicked" data-label="See the products" onClick={() => onJump('products')}>{L(T('View work', 'Vezi proiectele'))} <span aria-hidden>↓</span></button>
          </div>
        </div>
        <Monogram />
        <div className="availability">
          <img src="/me-96.webp" alt="Sergiu Țigan" width="40" height="40" />
          <span>Cluj-Napoca, RO</span>
          <span>{L(T('Open to remote work', 'Disponibil remote'))}</span>
        </div>
      </section>
      <section id="products" className="chapter" aria-labelledby="products-h">
        <h2 id="products-h">{L(T('Selected products', 'Produse proprii'))}</h2>
        <div className="projects">
          {PRODUCTS.map(p => {
            const cover = covers[p.id]
            return (
              <article key={p.id} id={'p-' + p.id} className={cover ? 'featured' : 'listing'}>
                <CaseLink id={p.caseId} onOpen={onOpen} data-track="Product Card Clicked" data-label={p.id}>
                  {cover && <div className={'print ' + p.id} aria-hidden>
                    <img loading="lazy" alt="" src={`/shots/${p.id}/${cover[0]}-800.webp`} />
                    <img loading="lazy" alt="" src={`/shots/${p.id}/${cover[1]}-400.webp`} />
                  </div>}
                  <h3>{p.name}</h3>
                  <p>{L(p.kind)}</p>
                </CaseLink>
                {p.url && <a className="external" href={p.url} target="_blank" rel="noreferrer">{new URL(p.url).hostname} ↗</a>}
              </article>
            )
          })}
        </div>
      </section>
      <section className="chapter" id="clients" aria-labelledby="clients-h">
        <h2 id="clients-h">{L(T('Client work', 'Proiecte pentru clienți'))}</h2>
        {clients.map(c => <div className="listing" key={c.id}>
          <CaseLink id={c.id} onOpen={onOpen}>
            <h3>{L(c.client)}</h3><p>{L(c.sector)}</p><small>{L(c.period)}</small>
          </CaseLink>
        </div>)}
        <details>
          <summary>{L(T('Earlier roles', 'Roluri anterioare'))} · 2015–2023</summary>
          {EARLIER.map(e => <div className="past" key={L(e.client)}>
            <h3>{L(e.client)}</h3><p>{L(e.note)}</p><small>{L(e.period)}</small>
          </div>)}
        </details>
      </section>
      <About />
      <Contact />
    </main>
  )
}

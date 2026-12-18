import { T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'
import { Rise, useReveal } from '../lib/hooks.jsx'

const HOW = [
  [T('I own the whole surface', 'Răspund de toată suprafața'), T('Data model, API contract, web, native apps, deploy, the changelog. When something breaks at 7 a.m. in a pastry kitchen, it is my phone that rings.', 'Model de date, contract de API, web, aplicații native, deploy, changelog. Când ceva se strică la 7 dimineața într-un laborator de cofetărie, telefonul meu sună.')],
  [T('Boring where it counts', 'Plictisitor acolo unde contează'), T('Migrations instead of destructive pushes, release branches, separate test and production environments, tests against a real database.', 'Migrări în loc de push-uri distructive, branch-uri de release, medii separate de test și producție, teste pe o bază de date reală.')],
  [T('AI where it reads, not where it guesses', 'AI unde citește, nu unde ghicește'), T('Alfred’s agent and Job Check work through typed tools and real sources. Automated review before a human opens a diff cut review time by 80% on my team.', 'Agentul din Alfred și Job Check lucrează prin tool-uri tipizate și surse reale. Review-ul automat înainte ca un om să deschidă diff-ul a redus timpul de review cu 80% în echipa mea.')],
]

export default function About() {
  const { L } = useLang()
  const [ref, on] = useReveal(0.2)
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <figure className={'photo' + (on ? ' on' : '')} ref={ref}>
        <img src="/me-800.webp" alt="Sergiu Țigan" width="800" height="800" loading="lazy" decoding="async" />
      </figure>
      <div>
        <p className="k mono">{L(T('About', 'Despre'))}</p>
        <Rise id="about-h" lines={[L(T('Frontend by trade.', 'Frontend de meserie.')), { text: L(T('Whole products by habit.', 'Produse întregi din obicei.')), dim: true }]} />
        <p className="lede">{L(T('Senior frontend engineer with 8+ years of Angular in automotive, banking and compliance. Based in Cluj-Napoca, with four hours of overlap with US Eastern.', 'Senior frontend engineer cu peste 8 ani de Angular în automotive, banking și conformitate. Din Cluj-Napoca, cu patru ore de suprapunere cu US Eastern.'))}</p>
        <dl className="how">
          {HOW.map(([k, v], i) => <div key={i} style={{ transitionDelay: 200 + i * 90 + 'ms' }} className={on ? 'on' : ''}><dt>{L(k)}</dt><dd>{L(v)}</dd></div>)}
        </dl>
        <p className="tools mono">Angular · NgRx · RxJS · TypeScript · React · Next.js · NestJS · Prisma · PostgreSQL · SwiftUI · Compose · Docker · Claude API</p>
      </div>
    </section>
  )
}

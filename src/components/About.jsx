import { T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'

const HOW = [
  [T('After launch', 'După lansare'), T('When something breaks at 7 a.m. in a pastry kitchen, my phone rings. I look after Horae from the database to the apps the team uses every day.', 'Când ceva nu merge la șapte dimineața în laboratorul de cofetărie, sună telefonul meu. Mă ocup de Horae de la baza de date până la aplicațiile pe care echipa le folosește zilnic.')],
  [T('Before each release', 'Înainte de fiecare versiune'), T('I test against a real database, keep test and production separate, and use migrations to change the schema without losing data.', 'Testez pe o bază de date reală, țin mediul de test separat de producție și folosesc migrări pentru a schimba structura bazei fără să pierd date.')],
  [T('Working with AI', 'Cum folosesc AI'), T('In Alfred and Job Check, I give the model tools to check the underlying data. On my team, automated checks before human review cut review time by 80%.', 'În Alfred și Job Check, modelul are instrumente cu care poate verifica datele la sursă. În echipa mea, verificările automate înainte de code review au redus timpul de review cu 80%.')],
]

export default function About() {
  const { L } = useLang()
  return (
    <section className="chapter split" id="about" aria-labelledby="about-h">
      <div>
        <h2 id="about-h">{L(T('How I work', 'Cum lucrez'))}</h2>
        <p className="lede">{L(T('I’ve worked with Angular for over eight years. I’m based in Cluj-Napoca, with four hours of overlap with teams on the US East Coast.', 'Lucrez cu Angular de peste opt ani. Sunt în Cluj-Napoca și am patru ore de program comun cu echipele de pe coasta de est a SUA.'))}</p>
      </div>
      <dl className="how">
        {HOW.map(([k, v]) => <div key={k.en}><dt>{L(k)}</dt><dd>{L(v)}</dd></div>)}
      </dl>
    </section>
  )
}

import Logo from '../Logo.jsx'
import { T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'

export default function Footer({ onPrivacy }) {
  const { L } = useLang()
  return (
    <footer className="ftr">
      <Logo size={16} />
      <span>© 2026 Sergiu-Marian Țigan, Next Level Tech SRL</span>
      <span className="soft">{L(T('Screenshots use invented data. React, Vite and three.js, no CSS framework.', 'Screenshoturile folosesc date inventate. React, Vite și three.js, fără framework CSS.'))}</span>
      <span className="right">
        <a href="https://github.com/SergiuTigan" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/sergiu-tigan" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:sergiu@tigan.dev">sergiu@tigan.dev</a>
        <a href="/privacy" onClick={e => { e.preventDefault(); onPrivacy?.() }}>{L(T('Privacy', 'Confidențialitate'))}</a>
      </span>
    </footer>
  )
}

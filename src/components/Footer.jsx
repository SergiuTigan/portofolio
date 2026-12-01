import { useEffect, useState } from 'react'
import Logo from '../Logo.jsx'
import { T } from '../data.js'
import { useLang } from '../lib/i18n.jsx'
import { SECRET_TOTAL } from '../lib/secrets.js'
import { foundSecrets } from './XRay.jsx'

export default function Footer() {
  const { L } = useLang()
  // how many X-ray secrets this visitor has found; shows up once there is one
  const [found, setFound] = useState(0)
  useEffect(() => {
    setFound(foundSecrets().size)
    const on = e => setFound(e.detail)
    window.addEventListener('xray-found', on)
    return () => window.removeEventListener('xray-found', on)
  }, [])

  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <Logo size={16} />
        <span>© 2026 Sergiu-Marian Țigan, Next Level Tech SRL</span>
        <span className="muted">{L(T('Screenshots use invented data. React and Vite, no CSS framework.', 'Screenshoturile folosesc date inventate. React și Vite, fără framework CSS.'))}</span>
        {found > 0 && <span className="ftr-found num">{L(T(`${found} / ${SECRET_TOTAL} secrets found`, `${found} / ${SECRET_TOTAL} secrete găsite`))}</span>}
        <span className="right">
          <a href="https://github.com/SergiuTigan" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/sergiu-tigan" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:sergiu@tigan.dev">sergiu@tigan.dev</a>
        </span>
      </div>
    </footer>
  )
}

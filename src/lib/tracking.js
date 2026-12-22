// What we measure, wired once for the whole site: delegated clicks, sections
// reached, scroll depth. Components don't import analytics for ordinary links;
// they only add data-track="Name" to the odd button that needs a custom event.
import { track } from './analytics.js'

const where = el => {
  if (el.closest('.nav, .sheet')) return 'nav'
  if (el.closest('.ftr')) return 'footer'
  return el.closest('section[id], article[id], main[id]')?.id || 'page'
}

export function startTracking(path) {
  if (typeof window === 'undefined') return () => {}

  const onClick = e => {
    const el = e.target.closest('a, button')
    if (!el) return
    const at = where(el)
    if (el.dataset.track) return track(el.dataset.track, { location: at, label: el.dataset.label || el.textContent.trim().slice(0, 60) })
    const href = el.getAttribute('href') || ''
    if (el.hasAttribute('download')) return track('CV Downloaded', { location: at })
    if (href.startsWith('mailto:')) return track('Email Clicked', { location: at })
    if (href.startsWith('tel:')) return track('Phone Clicked', { location: at })
    if (href.startsWith('/work/')) return track('Case Study Opened', { case: href.split('/')[2], location: at, from: path })
    if (/^https?:/.test(href) && !href.startsWith(window.location.origin)) return track('Outbound Link Clicked', { url: href, location: at })
  }
  document.addEventListener('click', onClick, { capture: true })

  // first touch on an interactive demo, once per case page
  let demoSeen = false
  const onDown = e => {
    if (demoSeen || !e.target.closest('.demo-scope')) return
    demoSeen = true
    track('Demo Interacted', { case: path.split('/')[2] })
  }
  document.addEventListener('pointerdown', onDown, { passive: true })

  // sections reached and scroll depth, once each per page view
  const seen = new Set()
  let depth = 0
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting || seen.has(en.target.id)) return
    seen.add(en.target.id)
    track('Section Viewed', { section: en.target.id, path })
  }))
  const watch = () => {
    document.querySelectorAll('main section[id], main article[id]').forEach(s => io.observe(s))
  }
  watch()
  const measure = () => {
    const pct = Math.min(100, Math.round(((window.scrollY + window.innerHeight) / Math.max(1, document.documentElement.scrollHeight)) * 100))
    for (const mark of [25, 50, 75, 100]) {
      if (pct >= mark && depth < mark) { depth = mark; track('Page Scrolled', { depth: mark, path }) }
    }
  }
  const resize = new ResizeObserver(() => { watch(); measure() })
  resize.observe(document.body)
  window.addEventListener('scroll', measure, { passive: true })

  return () => {
    document.removeEventListener('click', onClick, { capture: true })
    document.removeEventListener('pointerdown', onDown)
    io?.disconnect()
    resize.disconnect()
    window.removeEventListener('scroll', measure)
  }
}

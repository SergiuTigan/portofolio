// Magnetic buttons: anything marked data-magnetic leans toward the pointer,
// and its label (the inner span) leans further. One listener for the page.
import { useEffect } from 'react'

const PULL = 0.28   // how far the button follows, as a share of the offset
const LABEL = 0.18  // how much further the label goes
const REACH = 1.6   // the field extends this many half-sizes past the button

export default function Magnetic() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let held = null
    const release = el => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); el.classList.remove('mag-on') }
    const move = e => {
      const el = e.target.closest?.('[data-magnetic]') || (held && near(held, e) ? held : null)
      if (held && held !== el) { release(held); held = null }
      if (!el) return
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
      el.style.setProperty('--mx', (dx * PULL).toFixed(1) + 'px')
      el.style.setProperty('--my', (dy * PULL).toFixed(1) + 'px')
      el.style.setProperty('--lx', (dx * LABEL).toFixed(1) + 'px')
      el.style.setProperty('--ly', (dy * LABEL).toFixed(1) + 'px')
      el.classList.add('mag-on')
      held = el
    }
    const near = (el, e) => {
      const r = el.getBoundingClientRect()
      return Math.abs(e.clientX - (r.left + r.width / 2)) < (r.width / 2) * REACH && Math.abs(e.clientY - (r.top + r.height / 2)) < (r.height / 2) * REACH
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return null
}

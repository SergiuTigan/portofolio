// The cursor: a thin "+" that reads on any background (difference blend).
// Over anything clickable a ring closes in around it; over content that the
// pixel lens can break, the arms spread apart. Plus two small secrets:
// a note in the console, and the Konami code.
import { useEffect, useRef } from 'react'

const CLICK = 'a, button, [role="tab"], label, select, .g-btn, .chip, .cl-row, .pn-card'
const BREAK = '.frame img, .about-photo img, h1, h2, h3, p, dt, dd, figcaption, .cl-name, .cl-one, .dock-name'
const TYPE = 'input, textarea, [contenteditable="true"]'
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  // console note — for whoever opens devtools on a portfolio
  useEffect(() => {
    console.log(
      '%cST%c\n\nReading the source? Good sign.\nNo framework for the CSS, three.js for the particles, one person for the rest.\nsergiu@tigan.dev — or try the Konami code on the page.',
      'font: 600 40px Geist, sans-serif; color: #d6303f', 'font: 13px Geist Mono, monospace; color: inherit'
    )
  }, [])

  // Konami: the page goes to party mode for a while
  useEffect(() => {
    let i = 0, timer = 0
    const onKey = e => {
      if (e.target.closest?.(TYPE)) return
      i = e.key === KONAMI[i] || e.key.toLowerCase() === KONAMI[i] ? i + 1 : (e.key === KONAMI[0] ? 1 : 0)
      if (i < KONAMI.length) return
      i = 0
      const root = document.documentElement
      root.classList.add('party')
      const ro = root.lang === 'ro'
      const toast = document.createElement('div')
      toast.className = 'party-toast'
      toast.setAttribute('role', 'status')
      toast.textContent = ro ? 'Ai găsit codul. Acum angajează-mă: sergiu@tigan.dev' : 'You found it. Now hire me: sergiu@tigan.dev'
      document.body.appendChild(toast)
      clearTimeout(timer)
      timer = setTimeout(() => { root.classList.remove('party'); toast.remove() }, 9000)
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); clearTimeout(timer) }
  }, [])

  // the cursor itself
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    const d = dot.current, r = ring.current
    const pos = { x: -100, y: -100 }, lag = { x: -100, y: -100 }
    let raf = 0, still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tick = () => {
      raf = 0
      lag.x += (pos.x - lag.x) * (still ? 1 : 0.22); lag.y += (pos.y - lag.y) * (still ? 1 : 0.22)
      r.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0)`
      if (Math.abs(pos.x - lag.x) + Math.abs(pos.y - lag.y) > 0.3) raf = requestAnimationFrame(tick)
    }
    const onMove = e => {
      pos.x = e.clientX; pos.y = e.clientY
      d.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      const t = e.target instanceof Element ? e.target : null
      const typing = !!t?.closest(TYPE)
      root.classList.toggle('cursor-hidden', typing)
      root.classList.toggle('cursor-click', !typing && !!t?.closest(CLICK))
      root.classList.toggle('cursor-break', !typing && !t?.closest(CLICK) && !!t?.closest(BREAK) && !t?.closest('.demo-scope, form'))
      root.classList.remove('cursor-out')
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onOut = e => { if (!e.relatedTarget) root.classList.add('cursor-out') }
    const onDown = () => root.classList.add('cursor-down')
    const onUp = () => root.classList.remove('cursor-down')
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerout', onOut)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor', 'cursor-click', 'cursor-break', 'cursor-hidden', 'cursor-out', 'cursor-down')
      window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerout', onOut)
      window.removeEventListener('pointerdown', onDown); window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring"><i /></div>
      <div ref={dot} className="cursor-plus"><b /><b /><b /><b /></div>
    </div>
  )
}

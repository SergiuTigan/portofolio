// One animation loop for the whole site: Lenis smooth scroll plus every
// scroll-driven section. Sections subscribe with onFrame() and read their own
// progress with progress(); nothing else calls requestAnimationFrame.
import Lenis from 'lenis'

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const range = (v, a, b) => clamp((v - a) / (b - a))
export const ease = t => 1 - (1 - t) ** 3
export const smooth = t => t * t * (3 - 2 * t)
export const lerp = (a, b, t) => a + (b - a) * t

export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// scroll velocity in px per frame, smoothed (the reel skews with it)
export const motion = { vel: 0 }

const subs = new Set()
let lenis = null
let started = false
let lastY = 0

function start() {
  if (started || typeof window === 'undefined') return
  started = true
  if (!reduced()) lenis = new Lenis({ lerp: 0.085, smoothWheel: true })
  lastY = window.scrollY
  const loop = t => {
    lenis?.raf(t)
    const y = window.scrollY
    motion.vel += (y - lastY - motion.vel) * 0.2
    lastY = y
    subs.forEach(f => f(t))
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
}

export function onFrame(fn) {
  start()
  subs.add(fn)
  return () => subs.delete(fn)
}

export function scrollToEl(el) {
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 1.4 })
  else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
}

export function jumpTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

// 0 when the section's top meets the viewport top, 1 when its bottom meets the viewport bottom
export function progress(el) {
  const r = el.getBoundingClientRect()
  return clamp(-r.top / Math.max(1, r.height - window.innerHeight))
}

// near the viewport: worth animating this frame
export function near(el) {
  const r = el.getBoundingClientRect()
  return r.bottom > -window.innerHeight * 0.25 && r.top < window.innerHeight * 1.25
}

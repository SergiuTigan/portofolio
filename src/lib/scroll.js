// One requestAnimationFrame loop for the whole page. Lenis advances first,
// then every scroll-driven section reads its own progress and writes styles
// straight onto its elements: nothing goes through React state mid-scroll.
import Lenis from 'lenis'

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const lerp = (a, b, t) => a + (b - a) * t
/** Where v sits between a and b, clamped to 0–1. Every beat is written in it. */
export const range = (v, a, b) => clamp((v - a) / (b - a))
export const smooth = t => t * t * (3 - 2 * t)
export const easeOut = t => 1 - (1 - t) ** 3

const subs = new Set()
let lenis = null
let raf = 0
let users = 0

export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Start once (ref-counted, so StrictMode's double effect is harmless). */
export function startScroll() {
  users++
  if (users === 1) {
    if (!reducedMotion()) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 })
      document.documentElement.classList.add('lenis')
    }
    const loop = time => {
      lenis?.raf(time)
      subs.forEach(fn => fn(time))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
  }
  return () => {
    users--
    if (users > 0) return
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
    document.documentElement.classList.remove('lenis')
  }
}

export function onFrame(fn) {
  subs.add(fn)
  return () => subs.delete(fn)
}

/** Progress through a tall section whose child is position: sticky. */
export function pinProgress(el) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect, vh }
}

/** render(p) for one pinned section, only while on screen and only when p moved. */
export function drive(section, render) {
  let last = -1
  const tick = () => {
    const { p, rect, vh } = pinProgress(section)
    if (rect.bottom < -vh * 0.2 || rect.top > vh * 1.2) return
    if (Math.abs(p - last) < 0.00005) return
    last = p
    render(p, rect, vh)
  }
  const off = onFrame(tick)
  const reset = () => { last = -1 }
  window.addEventListener('resize', reset)
  tick()
  return () => { off(); window.removeEventListener('resize', reset) }
}

/** In-page jumps glide through Lenis; without it they jump. */
export function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? document.getElementById(target) : target
  if (el == null) return
  const num = typeof el === 'number'
  if (lenis) lenis.scrollTo(el, { duration: 1.4, offset: num ? 0 : (opts.offset ?? -64) })
  else if (num) window.scrollTo({ top: el, behavior: reducedMotion() ? 'auto' : 'smooth' })
  else el.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' })
}

/** Jump to the top at once (route changes), through Lenis when it runs. */
export function scrollTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

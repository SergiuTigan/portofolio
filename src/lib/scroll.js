// One animation loop for the whole site: Lenis smooth scroll plus every
// scroll-driven section. The loop never reads layout: section boxes are
// measured once (and again on resize or when the page height changes), and
// progress is plain arithmetic on scrollY. Sections write transforms and
// opacity only, and only when a value changes.
import Lenis from 'lenis'

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const range = (v, a, b) => clamp((v - a) / (b - a))
export const ease = t => 1 - (1 - t) ** 3
export const smooth = t => t * t * (3 - 2 * t)
export const lerp = (a, b, t) => a + (b - a) * t

// read once and kept current (matchMedia every frame is wasted work)
let rm = null
export const reduced = () => {
  if (typeof window === 'undefined') return false
  if (!rm) rm = window.matchMedia('(prefers-reduced-motion: reduce)')
  return rm.matches
}

// shared per-frame state: scroll position, viewport height, smoothed velocity (px/frame)
export const view = { y: 0, vh: 1, vw: 1, vel: 0, moved: true, docH: 1 }
export const motion = view

const subs = new Set()
const boxes = new Map()
const measurers = new Set()
let lenis = null
let started = false
let dirty = true

function measure() {
  view.vh = window.innerHeight
  view.vw = window.innerWidth
  view.docH = document.documentElement.scrollHeight
  const y = window.scrollY
  boxes.forEach((b, el) => {
    const r = el.getBoundingClientRect()
    b.top = r.top + y
    b.h = r.height
  })
  measurers.forEach(f => f())
  dirty = false
  view.moved = true
}

function start() {
  if (started || typeof window === 'undefined') return
  started = true
  if (!reduced()) lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 })
  const remeasure = () => { dirty = true }
  window.addEventListener('resize', remeasure, { passive: true })
  if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(document.body)
  document.fonts?.ready.then(remeasure)
  let lastY = window.scrollY
  const loop = t => {
    lenis?.raf(t)
    if (dirty) measure()
    const y = window.scrollY
    view.vel += (y - lastY - view.vel) * 0.2
    if (Math.abs(view.vel) < 0.01) view.vel = 0
    view.moved = view.moved || y !== lastY
    view.y = y
    lastY = y
    subs.forEach(f => f(t))
    view.moved = false
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
}

export function onFrame(fn) {
  start()
  subs.add(fn)
  return () => subs.delete(fn)
}

// register an element whose document box the loop should know
export function track(el) {
  start()
  boxes.set(el, { top: 0, h: 0 })
  dirty = true
  return () => boxes.delete(el)
}

// run fn whenever the layout is measured (for sections that cache more than their box)
export function onMeasure(fn) {
  start()
  measurers.add(fn)
  dirty = true
  return () => measurers.delete(fn)
}

export function boxOf(el) { return boxes.get(el) }

// 0 when the section's top meets the viewport top, 1 when its bottom meets the viewport bottom
export function progress(el) {
  const b = boxes.get(el)
  if (!b) return 0
  return clamp((view.y - b.top) / Math.max(1, b.h - view.vh))
}

// near the viewport: worth animating this frame
export function near(el) {
  const b = boxes.get(el)
  if (!b) return false
  return view.y + view.vh * 1.25 > b.top && view.y - view.vh * 0.25 < b.top + b.h
}

export function scrollToEl(el) {
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 1.2 })
  else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
}

export function jumpTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
  dirty = true
}

// write a style only when it changes (style writes are what cost)
const last = new WeakMap()
export function set(el, prop, value) {
  if (!el) return
  let m = last.get(el)
  if (!m) { m = {}; last.set(el, m) }
  if (m[prop] === value) return
  m[prop] = value
  el.style[prop] = value
}

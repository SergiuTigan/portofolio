import { useEffect, useRef, useState } from 'react'
import { onFrame, track, reduced, ease, clamp } from './scroll.js'

// run fn every frame while mounted; fn always sees the latest props through the ref
export function useFrame(fn) {
  const ref = useRef(fn)
  ref.current = fn
  useEffect(() => onFrame(t => ref.current(t)), [])
}

// a section the scroll loop measures; returns the ref to put on it
export function useTracked() {
  const ref = useRef(null)
  useEffect(() => (ref.current ? track(ref.current) : undefined), [])
  return ref
}

// adds .on once the element is a third into view (rising lines, counters)
export function useReveal(threshold = 0.3) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, on]
}

// "~250", "8+", "135": counts the digits up once visible, writing the text
// directly (no re-render per frame); the server renders the final value
export function Count({ value }) {
  const m = String(value).match(/^(\D*)(\d+)(.*)$/)
  const [ref, on] = useReveal(0.5)
  const num = useRef(null)
  useEffect(() => {
    if (!m || reduced() || !num.current) return
    if (!on) { num.current.textContent = '0'; return }
    const to = +m[2]
    const t0 = performance.now()
    let raf, shown = -1
    const step = t => {
      const k = ease(clamp((t - t0) / 1100))
      const n = Math.round(to * k)
      if (n !== shown) { shown = n; num.current.textContent = String(n) }
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [on]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span ref={ref}>{value}</span>
  return <span ref={ref} className="num">{m[1]}<span ref={num}>{m[2]}</span>{m[3]}</span>
}

// lines of a headline that rise into place, one after another
export function Rise({ lines, as: Tag = 'h2', className = '', id, delay = 0 }) {
  const [ref, on] = useReveal(0.2)
  return (
    <Tag ref={ref} id={id} className={'rise' + (on ? ' on' : '') + (className ? ' ' + className : '')}>
      {lines.map((l, i) => (
        <span className="rl" key={i}>
          <span style={{ transitionDelay: delay + i * 90 + 'ms' }} className={l.dim ? 'dim' : undefined}>{l.text ?? l}</span>
        </span>
      ))}
    </Tag>
  )
}

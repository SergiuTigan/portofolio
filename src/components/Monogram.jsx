import { useEffect, useRef } from 'react'
import Logo from '../Logo.jsx'

export default function Monogram() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let active = true
    let dispose
    const load = () => {
      if (motion.matches || navigator.connection?.saveData) return
      import('../lib/monogram.js').then(({ mount }) => {
        if (active && !motion.matches && !dispose) dispose = mount(canvas)
      }).catch(error => console.warn('Using static SȚ mark:', error))
    }
    const update = () => {
      dispose?.()
      dispose = undefined
      load()
    }
    load()
    motion.addEventListener('change', update)
    return () => {
      active = false
      motion.removeEventListener('change', update)
      dispose?.()
    }
  }, [])

  return (
    <div className="monogram" aria-hidden="true">
      <Logo size={240} />
      <canvas ref={ref} />
    </div>
  )
}

// The hero's one loud moment: the ST mark as a field of particles in 3D.
// Points fly in from a loose sphere, settle into the letters, then breathe;
// the pointer tilts the whole field and pushes nearby points aside. The red
// points are the comma of the Ț — the same single accent as the logo.
// three.js loads lazily; reduced motion gets the settled mark, no animation.
import { useEffect, useRef, useState } from 'react'
import { MARK_INK, MARK_COMMA, MARK_BOX } from '../Logo.jsx'

const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

// Sample points inside the glyph paths by rasterising them to a canvas.
function sample(count) {
  const W = 520, scale = W / MARK_BOX.w, H = Math.ceil(MARK_BOX.h * scale)
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const g = c.getContext('2d', { willReadFrequently: true })
  g.setTransform(scale, 0, 0, scale, -MARK_BOX.x * scale, -MARK_BOX.y * scale)
  g.fillStyle = '#000'; g.fill(new Path2D(MARK_INK))
  g.fillStyle = '#f00'; g.fill(new Path2D(MARK_COMMA))
  const px = g.getImageData(0, 0, W, H).data
  const ink = [], red = []
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) {
    const i = (y * W + x) * 4
    if (px[i + 3] < 128) continue
    ;(px[i] > 128 ? red : ink).push([x, y])
  }
  // same density as the letters, so the comma keeps its tail and reads as a comma
  const nRed = Math.round(count * red.length / (ink.length + red.length))
  const pick = (arr, n) => Array.from({ length: n }, () => arr[(Math.random() * arr.length) | 0])
  const pts = [...pick(ink, count - nRed).map(p => [...p, 0]), ...pick(red, nRed).map(p => [...p, 1])]
  const s = 2.6 / W // world units: mark ~2.6 wide
  return pts.map(([x, y, r]) => [(x - W / 2) * s + (Math.random() - 0.5) * s * 2, -(y - H * 0.42) * s + (Math.random() - 0.5) * s * 2, r])
}

export default function HeroMark() {
  const host = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let disposed = false
    let cleanup = () => {}
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    import('./three-lite.js').then(THREE => {
      if (disposed) return
      const small = window.innerWidth < 720
      const COUNT = small ? 4200 : 8000
      const DUST = small ? 260 : 520 // loose points around the mark give the space depth
      const pts = sample(COUNT - DUST)
      for (let i = 0; i < DUST; i++) {
        const a = Math.random() * Math.PI * 2, r = 1.15 + Math.random() * 0.5
        pts.push([Math.cos(a) * r * 1.1, Math.sin(a) * r * 0.8, 2])
      }

      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'low-power' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      el.appendChild(renderer.domElement)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
      camera.position.set(0, 0, 6)

      const target = new Float32Array(COUNT * 3)
      const start = new Float32Array(COUNT * 3)
      const red = new Float32Array(COUNT)
      const seed = new Float32Array(COUNT)
      pts.forEach(([x, y, r], i) => {
        const depth = r === 2 ? (Math.random() - 0.5) * 2.4 : (Math.random() - 0.5) * 0.3 // extruded volume
        target.set([x, y, depth], i * 3)
        const u = Math.random() * Math.PI * 2, v = Math.acos(2 * Math.random() - 1), R = 2.4 + Math.random() * 1.6
        start.set([R * Math.sin(v) * Math.cos(u), R * Math.sin(v) * Math.sin(u), R * Math.cos(v)], i * 3)
        red[i] = r; seed[i] = Math.random()
      })

      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(target, 3))
      geo.setAttribute('aStart', new THREE.BufferAttribute(start, 3))
      geo.setAttribute('aRed', new THREE.BufferAttribute(red, 1))
      geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))

      const uniforms = {
        uT: { value: 0 }, uIntro: { value: still ? 1 : 0 },
        uPointer: { value: new THREE.Vector3(9, 9, 0) }, uPush: { value: 0 },
        uInk: { value: new THREE.Color(css('--ink') || '#15171c') },
        uAccent: { value: new THREE.Color(css('--accent') || '#d6303f') },
        uSize: { value: (small ? 3.6 : 4.2) * renderer.getPixelRatio() },
      }
      const mat = new THREE.ShaderMaterial({
        uniforms, transparent: true, depthWrite: false,
        vertexShader: `
          uniform float uT, uIntro, uPush, uSize; uniform vec3 uPointer;
          attribute vec3 aStart; attribute float aRed, aSeed;
          varying float vRed, vA;
          void main() {
            float k = clamp(uIntro * 1.35 - aSeed * 0.35, 0.0, 1.0);
            k = 1.0 - pow(1.0 - k, 3.0);
            vec3 p = mix(aStart, position, k);
            p.z += sin(uT * 0.9 + aSeed * 6.2831 + p.x * 1.4) * 0.035;
            vec3 d = p - uPointer; float r = length(d.xy);
            p.xy += normalize(d.xy + 1e-4) * uPush * 0.38 * smoothstep(0.55, 0.0, r);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            float dust = step(1.5, aRed);
            gl_PointSize = uSize * (0.6 + aSeed * 0.6) * (6.0 / -mv.z) * (1.0 - dust * 0.35);
            vRed = aRed * (1.0 - dust); vA = (0.3 + 0.7 * k) * mix(0.9, 0.28, dust);
          }`,
        fragmentShader: `
          uniform vec3 uInk, uAccent; varying float vRed, vA;
          void main() {
            vec2 c = gl_PointCoord - 0.5; float d = length(c);
            if (d > 0.5) discard;
            gl_FragColor = vec4(mix(uInk, uAccent, vRed), vA * smoothstep(0.5, 0.32, d));
          }`,
      })
      const field = new THREE.Points(geo, mat)
      scene.add(field)

      const size = () => {
        const w = el.clientWidth, h = el.clientHeight
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        // keep the whole mark in frame on narrow boxes
        camera.position.z = w / h < 1 ? 6 / (w / h) * 0.9 : 6
        camera.updateProjectionMatrix()
        if (still) renderer.render(scene, camera) // setSize clears the canvas
      }
      size()
      const ro = new ResizeObserver(size); ro.observe(el)

      // pointer: tilt + push, in the plane z=0
      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
      const aim = { x: 0, y: 0 }, hit = new THREE.Vector3()
      let pushTo = 0
      const onMove = e => {
        const r = el.getBoundingClientRect()
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
        aim.x = ndc.x; aim.y = ndc.y
        ray.setFromCamera(ndc, camera)
        if (ray.ray.intersectPlane(plane, hit)) field.worldToLocal(uniforms.uPointer.value.copy(hit))
        pushTo = 1
      }
      const onLeave = () => { aim.x = 0; aim.y = 0; pushTo = 0 }
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)

      // theme changes repaint the colours
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const recolor = () => { uniforms.uInk.value.set(css('--ink')); uniforms.uAccent.value.set(css('--accent')); if (still) renderer.render(scene, camera) }
      mq.addEventListener('change', recolor)

      let raf = 0, visible = true, t0 = performance.now(), last = t0
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf && !still) raf = requestAnimationFrame(tick) })
      io.observe(el)
      function tick(now) {
        raf = 0
        if (pushTo === 0 && uniforms.uIntro.value >= 1 && uniforms.uPush.value < 0.01 && now - last < 33) { raf = requestAnimationFrame(tick); return }
        const dt = Math.min(0.05, (now - last) / 1000); last = now
        uniforms.uT.value = (now - t0) / 1000
        uniforms.uIntro.value = Math.min(1, uniforms.uIntro.value + dt / 2.2)
        uniforms.uPush.value += (pushTo - uniforms.uPush.value) * 0.08
        const idle = Math.sin(uniforms.uT.value * 0.35) * 0.18
        field.rotation.y += ((aim.x * 0.45 + idle) - field.rotation.y) * 0.05
        field.rotation.x += ((-aim.y * 0.3) - field.rotation.x) * 0.05
        renderer.render(scene, camera)
        if (visible && !document.hidden) raf = requestAnimationFrame(tick)
      }
      const onVis = () => { if (!document.hidden && visible && !raf && !still) raf = requestAnimationFrame(tick) }
      document.addEventListener('visibilitychange', onVis)
      if (still) { field.rotation.set(-0.08, 0.22, 0); renderer.render(scene, camera) } else raf = requestAnimationFrame(tick)
      setReady(true)

      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
        el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave)
        mq.removeEventListener('change', recolor); document.removeEventListener('visibilitychange', onVis)
        geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove()
      }
    }).catch(() => setFailed(true)) // no WebGL: drop the box instead of leaving a hole

    return () => { disposed = true; cleanup() }
  }, [])

  if (failed) return null
  return <div ref={host} className={'hero-mark' + (ready ? ' ready' : '')} aria-hidden="true" />
}

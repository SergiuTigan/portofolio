// A page-wide lattice of points that only exists around the cursor: it is
// revealed under the pointer, bulges away from it like a lens and leaves a
// fading wake as the pointer moves. It grows over anything clickable.
// One fixed canvas above the page with pointer-events off and a difference
// blend, so it reads on light, dark and photos alike. Fine pointers only;
// reduced motion and touch devices never load it.
import { useEffect, useRef } from 'react'

const GAP = 22 // px between lattice points
const TRAIL = 16 // remembered pointer positions

export default function CursorField() {
  const host = useRef(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let disposed = false
    let cleanup = () => {}

    import('./three-lite.js').then(THREE => {
      if (disposed) return
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'low-power' })
      const dpr = Math.min(window.devicePixelRatio, 2)
      renderer.setPixelRatio(dpr)
      el.appendChild(renderer.domElement)
      const scene = new THREE.Scene()
      const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -1, 1) // pixel space, y down

      const trail = Array.from({ length: TRAIL }, () => new THREE.Vector3(-9999, -9999, 0))
      const uniforms = {
        uTrail: { value: trail },
        uMouse: { value: new THREE.Vector2(-9999, -9999) },
        uVel: { value: new THREE.Vector2() },
        uHover: { value: 0 },
        uDpr: { value: dpr },
      }
      const mat = new THREE.ShaderMaterial({
        uniforms, transparent: true, depthWrite: false, depthTest: false,
        vertexShader: `
          uniform vec3 uTrail[${TRAIL}]; uniform vec2 uMouse, uVel; uniform float uHover, uDpr;
          varying float vA;
          void main() {
            vec2 p = position.xy;
            float reveal = 0.0; vec2 disp = vec2(0.0);
            for (int i = 0; i < ${TRAIL}; i++) {
              vec3 t = uTrail[i];
              vec2 d = p - t.xy; float r = length(d);
              float f = t.z * smoothstep(110.0 + 40.0 * uHover, 0.0, r);
              reveal = max(reveal, f);
              disp += normalize(d + 1e-3) * f * 10.0;
            }
            // the lens under the pointer
            vec2 d = p - uMouse; float r = length(d);
            float R = 170.0 + 90.0 * uHover;
            float lens = smoothstep(R, 0.0, r);
            disp += normalize(d + 1e-3) * lens * (44.0 + 30.0 * uHover);
            disp += uVel * lens * 0.9; // dragged along with the motion
            reveal = max(reveal, lens);
            vec2 q = p + disp;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 0.0, 1.0);
            gl_PointSize = (1.6 + 3.4 * lens + 1.6 * uHover * lens) * uDpr;
            vA = reveal;
          }`,
        fragmentShader: `
          varying float vA;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5 || vA < 0.01) discard;
            gl_FragColor = vec4(vec3(1.0), min(1.0, vA * 0.9) * smoothstep(0.5, 0.2, d));
          }`,
      })
      let points = null

      const build = () => {
        const w = window.innerWidth, h = window.innerHeight
        renderer.setSize(w, h, false)
        camera.right = w; camera.bottom = h; camera.updateProjectionMatrix()
        const cols = Math.ceil(w / GAP) + 2, rows = Math.ceil(h / GAP) + 2
        const pos = new Float32Array(cols * rows * 3)
        let k = 0
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
          pos[k++] = x * GAP - GAP / 2; pos[k++] = y * GAP - GAP / 2; pos[k++] = 0
        }
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
        if (points) { scene.remove(points); points.geometry.dispose() }
        points = new THREE.Points(geo, mat)
        scene.add(points)
        wake()
      }

      const mouse = { x: -9999, y: -9999, px: -9999, py: -9999, in: false }
      let hoverTo = 0, raf = 0, last = 0
      const wake = () => { if (!raf) raf = requestAnimationFrame(tick) }
      const onMove = e => {
        mouse.x = e.clientX; mouse.y = e.clientY; mouse.in = true
        hoverTo = e.target.closest?.('a, button, input, select, textarea, label, .g-btn, .chip, .cl-row, .pn-card') ? 1 : 0
        wake()
      }
      const onOut = e => { if (!e.relatedTarget) { mouse.in = false; wake() } }
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerout', onOut)
      window.addEventListener('resize', build)
      document.addEventListener('scroll', wake, { passive: true })

      let head = 0, sinceDrop = 0
      function tick(now) {
        raf = 0
        const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now
        // smoothed pointer and velocity
        const m = uniforms.uMouse.value
        if (mouse.in) {
          if (m.x < -1000) m.set(mouse.x, mouse.y)
          m.x += (mouse.x - m.x) * 0.35; m.y += (mouse.y - m.y) * 0.35
        } else m.set(-9999, -9999)
        const v = uniforms.uVel.value
        v.x += ((mouse.x - mouse.px) - v.x) * 0.25; v.y += ((mouse.y - mouse.py) - v.y) * 0.25
        mouse.px = mouse.x; mouse.py = mouse.y
        uniforms.uHover.value += (hoverTo - uniforms.uHover.value) * 0.12
        // drop a wake point every ~24ms while moving; all of them fade
        sinceDrop += dt
        if (mouse.in && Math.hypot(v.x, v.y) > 0.6 && sinceDrop > 0.024) {
          sinceDrop = 0
          trail[head].set(m.x, m.y, 0.8); head = (head + 1) % TRAIL
        }
        let alive = mouse.in && (Math.abs(v.x) + Math.abs(v.y) > 0.05 || Math.abs(hoverTo - uniforms.uHover.value) > 0.01)
        for (const t of trail) { t.z *= Math.pow(0.04, dt); if (t.z > 0.01) alive = true }
        renderer.render(scene, camera)
        if (alive) raf = requestAnimationFrame(tick)
        else last = 0
      }

      build()
      el.classList.add('on')
      cleanup = () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerout', onOut)
        window.removeEventListener('resize', build); document.removeEventListener('scroll', wake)
        points?.geometry.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove()
      }
    }).catch(() => {})

    return () => { disposed = true; cleanup() }
  }, [])

  return <div ref={host} className="cursor-field" aria-hidden="true" />
}

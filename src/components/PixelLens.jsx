// The hero's ST effect, on whatever is under the cursor. The hovered image or
// block of text dissolves into particles sampled from its own pixels (its
// own colours), with depth; exactly like the ST field they breathe, the
// whole thing tilts toward the pointer in 3D, and the pointer pushes the
// particles aside with the same soft falloff. On leave they settle back and
// the original returns. The original stays in place at opacity 0 meanwhile,
// so links and clicks keep working. Fine pointers only; touch and reduced
// motion never load it.
import { useEffect } from 'react'
import { secretFor } from '../lib/secrets.js'

const IMG = '.frame img, .about-photo img, .hero-who img'
const TEXT = 'h1, h2, h3, p, dt, dd, figcaption, .cl-name, .cl-one, .cl-period, .dock-name, .dock-kind, .side li span, .side li b, .earlier li b, .earlier li span, .stack-line'
const SKIP = '.demo-scope, form, dialog, .hdr, .hero-mark, .btn, button:not(.cl-row):not(.dock-item):not(.g-btn), input, textarea, select'
const PAD = 110       // room around text for particles to be pushed into
const FOV = 30
// the hero's numbers, in pixels (ST is ~450px wide there)
const PUSH = 66, REACH = 95, BREATH = 6

const VERT = `
  uniform float uT, uIn, uPush, uSize, uDist; uniform vec3 uPointer;
  attribute vec3 aOff; attribute vec4 aCol; attribute float aSeed;
  varying vec4 vCol; varying float vA;
  void main() {
    float k = clamp(uIn * 1.35 - aSeed * 0.35, 0.0, 1.0);
    k = 1.0 - pow(1.0 - k, 3.0);
    vec3 p = position + aOff * (1.0 - k);
    p.z += sin(uT * 0.9 + aSeed * 6.2831 + p.x * 0.0054) * ${BREATH.toFixed(1)} * uPush;
    vec2 d = p.xy - uPointer.xy; float r = length(d);
    p.xy += normalize(d + 1e-4) * uPush * ${PUSH.toFixed(1)} * smoothstep(${REACH.toFixed(1)}, 0.0, r);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.85 + aSeed * 0.3) * (uDist / -mv.z);
    vCol = aCol; vA = 0.35 + 0.65 * k;
  }`
const FRAG = `
  varying vec4 vCol; varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = vCol.a * vA * smoothstep(0.5, 0.42, d);
    gl_FragColor = vec4(vCol.rgb * a, a);
  }`

// Paint a block of text into a canvas at exactly the place each word sits.
function rasterText(el, w, h) {
  const c = document.createElement('canvas')
  c.width = Math.ceil(w); c.height = Math.ceil(h)
  const g = c.getContext('2d', { willReadFrequently: true })
  const box = el.getBoundingClientRect()
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const cs = getComputedStyle(n.parentElement)
    if (cs.visibility === 'hidden' || cs.display === 'none') continue
    g.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
    if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing
    g.fillStyle = cs.color
    const m = g.measureText('Hg')
    const asc = m.fontBoundingBoxAscent ?? parseFloat(cs.fontSize) * 0.8
    const desc = m.fontBoundingBoxDescent ?? parseFloat(cs.fontSize) * 0.2
    const s = n.textContent, re = /\S+/g
    let mt
    while ((mt = re.exec(s))) {
      range.setStart(n, mt.index); range.setEnd(n, mt.index + mt[0].length)
      const rc = range.getClientRects()[0]
      if (rc) g.fillText(mt[0], rc.left - box.left, rc.top - box.top + (rc.height - asc - desc) / 2 + asc)
    }
  }
  return c
}

// An image as the browser shows it (object-fit cover included), at its box size.
function rasterImage(img, w, h) {
  const c = document.createElement('canvas')
  c.width = Math.ceil(w); c.height = Math.ceil(h)
  const g = c.getContext('2d', { willReadFrequently: true })
  const iw = img.naturalWidth, ih = img.naturalHeight
  if (getComputedStyle(img).objectFit === 'cover') {
    const s = Math.max(w / iw, h / ih)
    g.drawImage(img, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s)
  } else g.drawImage(img, 0, 0, w, h)
  return c
}

// Particles from a raster: every `step` px where there is ink, with its colour.
function sample(c, step, alphaMin, depth) {
  const { width: W, height: H } = c
  const px = c.getContext('2d').getImageData(0, 0, W, H).data
  const pos = [], col = [], off = [], seed = []
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
    const jx = x + Math.random() * step, jy = y + Math.random() * step
    const i = ((jy | 0) * W + (jx | 0)) * 4
    const a = px[i + 3]
    if (a < alphaMin) continue
    pos.push(jx - W / 2, -(jy - H / 2), (Math.random() - 0.5) * depth)
    col.push(px[i] / 255, px[i + 1] / 255, px[i + 2] / 255, a / 255)
    const u = Math.random() * Math.PI * 2, v = Math.acos(2 * Math.random() - 1), R = 20 + Math.random() * 40
    off.push(R * Math.sin(v) * Math.cos(u), R * Math.sin(v) * Math.sin(u), R * Math.cos(v))
    seed.push(Math.random())
  }
  return { pos, col, off, seed }
}

function clipFor(el, pad) {
  const r = el.getBoundingClientRect()
  let top = r.top - pad, left = r.left - pad, right = r.right + pad, bottom = r.bottom + pad
  for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
    const cs = getComputedStyle(a)
    if (cs.overflow !== 'visible' || cs.overflowX !== 'visible') {
      const b = a.getBoundingClientRect()
      top = Math.max(top, b.top); left = Math.max(left, b.left); right = Math.min(right, b.right); bottom = Math.min(bottom, b.bottom)
    }
  }
  const t = top - (r.top - pad), l = left - (r.left - pad), rr = r.right + pad - right, bb = r.bottom + pad - bottom
  return `inset(${Math.max(0, t)}px ${Math.max(0, rr)}px ${Math.max(0, bb)}px ${Math.max(0, l)}px)`
}

export default function PixelLens() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let disposed = false
    let cleanup = () => {}

    import('./three-lite.js').then(THREE => {
      if (disposed) return
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' })
      const dpr = Math.min(window.devicePixelRatio, 2)
      renderer.setPixelRatio(dpr)
      const canvas = renderer.domElement
      canvas.className = 'pixel-lens'
      canvas.setAttribute('aria-hidden', 'true')
      document.body.appendChild(canvas)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 6000)
      const uniforms = {
        uT: { value: 0 }, uIn: { value: 0 }, uPush: { value: 0 }, uSize: { value: 2 }, uDist: { value: 1000 },
        uPointer: { value: new THREE.Vector3(1e5, 1e5, 0) },
      }
      const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, depthTest: false })
      mat.premultipliedAlpha = true
      let field = null
      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3()

      let cur = null
      let want = 0, raf = 0, t0 = performance.now(), last = t0
      const ptr = { x: -1, y: -1 }
      const aim = { x: 0, y: 0 }

      const release = () => {
        if (!cur) return
        cur.el.style.opacity = cur.prevOpacity
        cur.secret.remove()
        if (cur.parentPos !== null) cur.el.parentElement.style.position = cur.parentPos
        cur = null
        canvas.style.display = 'none'
        document.body.appendChild(canvas)
        if (field) { scene.remove(field); field.geometry.dispose(); field = null }
      }

      const place = () => {
        const r = cur.el.getBoundingClientRect()
        if (cur.isImg) {
          canvas.style.left = cur.secret.style.left = cur.el.offsetLeft + 'px'
          canvas.style.top = cur.secret.style.top = cur.el.offsetTop + 'px'
        } else {
          cur.secret.style.left = r.left + window.scrollX + 'px'
          cur.secret.style.top = r.top + window.scrollY + 'px'
          canvas.style.left = r.left + window.scrollX - PAD + 'px'
          canvas.style.top = r.top + window.scrollY - PAD + 'px'
          canvas.style.clipPath = clipFor(cur.el, PAD)
        }
        return r
      }

      const begin = el => {
        release()
        const isImg = el.tagName === 'IMG'
        if (isImg && !(el.complete && el.naturalWidth)) return
        const r = el.getBoundingClientRect()
        if (r.width < 8 || r.height < 8) return
        const cs = getComputedStyle(el)
        const fs = parseFloat(cs.fontSize)
        const step = isImg ? Math.max(2, Math.sqrt(r.width * r.height / 90000)) : Math.max(1, fs / 40)
        let s
        try {
          s = isImg ? sample(rasterImage(el, r.width, r.height), step, 10, 16)
                    : sample(rasterText(el, r.width, r.height), step, 90, 18)
        } catch { return } // a tainted image: leave it alone
        if (!s.pos.length) return

        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.Float32BufferAttribute(s.pos, 3))
        geo.setAttribute('aCol', new THREE.Float32BufferAttribute(s.col, 4))
        geo.setAttribute('aOff', new THREE.Float32BufferAttribute(s.off, 3))
        geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(s.seed, 1))
        field = new THREE.Points(geo, mat)
        field.rotation.set(0, 0, 0)
        scene.add(field)

        const pad = isImg ? 0 : PAD
        const W = r.width + pad * 2, H = r.height + pad * 2
        renderer.setSize(W, H, false)
        canvas.style.width = W + 'px'; canvas.style.height = H + 'px'
        camera.aspect = W / H
        const dist = (H / 2) / Math.tan((FOV / 2) * Math.PI / 180)
        camera.position.set(0, 0, dist); camera.near = dist / 10; camera.far = dist * 4
        camera.updateProjectionMatrix()
        uniforms.uDist.value = dist
        uniforms.uSize.value = (isImg ? step * 2.1 : step * 1.25 + 0.5) * dpr
        uniforms.uIn.value = 0; uniforms.uPush.value = 0
        canvas.style.borderRadius = isImg ? cs.borderRadius : '0'
        canvas.style.filter = isImg ? cs.filter : 'none'
        canvas.style.display = 'block'

        // what shows through the hole
        const sec = secretFor(el)
        const secret = document.createElement('div')
        secret.className = 'lens-secret' + (sec.dark ? ' dark' : '')
        secret.setAttribute('aria-hidden', 'true')
        secret.style.width = r.width + 'px'; secret.style.height = r.height + 'px'
        secret.style.borderRadius = isImg ? cs.borderRadius : '0'
        const reps = Math.ceil((r.width * r.height) / Math.max(1, sec.text.length * 9 * 24)) + 3
        secret.textContent = Array(reps).fill(sec.text).join('   ·   ')

        let parentPos = null
        if (isImg) {
          const par = el.parentElement
          if (getComputedStyle(par).position === 'static') { parentPos = par.style.position; par.style.position = 'relative' }
          canvas.style.clipPath = 'none'
          canvas.style.zIndex = 'auto' // DOM order: whatever overlaps the image stays on top
          par.insertBefore(canvas, el.nextSibling)
          par.insertBefore(secret, canvas)
        } else { canvas.style.zIndex = '35'; document.body.appendChild(secret); document.body.appendChild(canvas) }

        cur = { el, isImg, parentPos, secret, prevOpacity: el.style.opacity, tilt: Math.min(0.45, 0.45 * 460 / Math.max(r.width, r.height)) }
        want = 1
        place()
        render()
        el.style.opacity = '0'
        loop()
      }

      function render() {
        const r = place()
        // pointer → ray → the field's own plane, exactly as in the hero
        const W = parseFloat(canvas.style.width), H = parseFloat(canvas.style.height)
        const cx = ptr.x - (r.left - (cur.isImg ? 0 : PAD)), cy = ptr.y - (r.top - (cur.isImg ? 0 : PAD))
        ndc.set((cx / W) * 2 - 1, -(cy / H) * 2 + 1)
        aim.x = Math.max(-1, Math.min(1, ((ptr.x - r.left) / r.width) * 2 - 1))
        aim.y = Math.max(-1, Math.min(1, -(((ptr.y - r.top) / r.height) * 2 - 1)))
        field.updateMatrixWorld()
        ray.setFromCamera(ndc, camera)
        if (ray.ray.intersectPlane(plane, hit)) field.worldToLocal(uniforms.uPointer.value.copy(hit))
        // the secret shows only where the particles have been pushed away
        const k = uniforms.uPush.value, lx = ptr.x - r.left, ly = ptr.y - r.top
        const m = `radial-gradient(circle at ${lx}px ${ly}px, #000 ${REACH * 0.42 * k}px, transparent ${REACH * 0.72 * k}px)`
        cur.secret.style.webkitMaskImage = cur.secret.style.maskImage = m
        renderer.render(scene, camera)
      }

      function loop() { if (!raf) raf = requestAnimationFrame(tick) }
      function tick(now) {
        raf = 0
        if (!cur || !field) return
        const dt = Math.min(0.05, (now - last) / 1000); last = now
        uniforms.uT.value = (now - t0) / 1000
        uniforms.uIn.value = Math.min(1, uniforms.uIn.value + dt / 0.55)
        uniforms.uPush.value += (want - uniforms.uPush.value) * 0.08
        const ty = want ? aim.x * cur.tilt : 0, tx = want ? -aim.y * cur.tilt * 0.66 : 0
        field.rotation.y += (ty - field.rotation.y) * 0.05
        field.rotation.x += (tx - field.rotation.x) * 0.05
        if (!want && uniforms.uPush.value < 0.02 && Math.abs(field.rotation.y) + Math.abs(field.rotation.x) < 0.004) { release(); return }
        render()
        loop() // like the ST: alive while it is under the pointer
      }

      const targetAt = e => {
        const t = e.target
        if (!(t instanceof Element) || t.closest(SKIP)) return null
        if (t === canvas) return cur?.el ?? null
        if (t.matches(IMG)) return t
        const img = t.closest('.frame, .about-photo')?.querySelector('img')
        if (img && img.matches(IMG)) return img
        const txt = t.closest(TEXT)
        return txt && !txt.querySelector('img, svg, canvas') ? txt : null // never hide a picture with the text
      }

      const onMove = e => {
        ptr.x = e.clientX; ptr.y = e.clientY
        const t = targetAt(e)
        if (t && t !== cur?.el) begin(t)
        else if (!t && cur) want = 0
        else if (t) want = 1
        if (cur) loop()
      }
      const onScroll = () => { if (cur) { want = 0; loop() } }
      const onLeave = e => { if (!e.relatedTarget && cur) { want = 0; loop() } }
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true, capture: true })
      document.addEventListener('pointerout', onLeave)

      cleanup = () => {
        release(); cancelAnimationFrame(raf)
        window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll, { capture: true })
        document.removeEventListener('pointerout', onLeave)
        mat.dispose(); renderer.dispose(); canvas.remove()
      }
    }).catch(() => {})

    return () => { disposed = true; cleanup() }
  }, [])
  return null
}

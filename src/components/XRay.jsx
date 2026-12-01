// X-ray: wherever the pointer is — text, photo, empty background — the page's
// own pixels part around it and something behind shows through. Over a photo
// is its X-ray: the edges of exactly what is under the pointer, glowing on a
// dark grid. Some elements hide a note behind them (lib/secrets.js); it sits
// still on its element and the lens uncovers it as it passes.
//
// How: a small region around the pointer is repainted into a 2D canvas
// (backgrounds, borders, images, text — the page as it looks), and a WebGL
// lens squeezes those pixels out of the middle into dots around the rim.
// Fine pointers only; touch and reduced motion never load it.
import { useEffect } from 'react'
import { secretAt, allSecrets, SECRET_TOTAL } from '../lib/secrets.js'
import { MARK_INK, MARK_COMMA, MARK_BOX } from '../Logo.jsx'

const R = 118            // lens radius, px
const SNAP = R * 4       // repainted square around the pointer
const CELL = 4           // pixel size of the dots
const NO_LENS = 'input, textarea, select, .hero-mark, dialog, .demo-scope'
const CLICK = 'a, button, [role="tab"], label, .g-btn, .chip, .cl-row, .pn-card'

const VERT = `attribute vec2 a; varying vec2 v; void main() { v = a; gl_Position = vec4(a.x * 2.0 - 1.0, 1.0 - a.y * 2.0, 0.0, 1.0); }`
const FRAG = `precision highp float;
varying vec2 v;
uniform sampler2D uSnap; uniform vec2 uOrigin, uSnapSize, uPtr, uTexel; uniform float uS, uT, uLines, uHole;
float lum(vec2 uv) { return dot(texture2D(uSnap, uv).rgb, vec3(0.299, 0.587, 0.114)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  float R = ${R.toFixed(1)}, C = ${CELL.toFixed(1)};
  vec2 client = uPtr - vec2(R) + v * 2.0 * R;      // this fragment, in page (client) px
  float r = length(client - uPtr);
  if (r > R) discard;
  float edge = smoothstep(R, R * 0.8, r);         // the lens fades into the real page
  vec2 cell = floor(client / C);
  vec2 q = (cell + 0.5) * C;                       // the dot this fragment belongs to
  float hsh = hash(cell);
  q += (vec2(hash(cell + 7.1), hash(cell + 3.3)) - 0.5) * C * 0.5 + vec2(sin(uT * 1.7 + hsh * 6.28), cos(uT * 1.3 + hsh * 6.28)) * 0.5;
  vec2 dq = q - uPtr; float rq = length(dq);
  float h = R * uHole * uS * (0.9 + 0.2 * hsh);   // the hole, with a torn edge
  if (rq < h) {
    // inside the hole: the X-ray of what is really there — its edges, glowing
    vec2 uv = (client - uOrigin) / uSnapSize, e = uTexel;
    float gx = -lum(uv + vec2(-e.x, -e.y)) - 2.0 * lum(uv + vec2(-e.x, 0.0)) - lum(uv + vec2(-e.x, e.y))
             +  lum(uv + vec2( e.x, -e.y)) + 2.0 * lum(uv + vec2( e.x, 0.0)) + lum(uv + vec2( e.x, e.y));
    float gy = -lum(uv + vec2(-e.x, -e.y)) - 2.0 * lum(uv + vec2(0.0, -e.y)) - lum(uv + vec2(e.x, -e.y))
             +  lum(uv + vec2(-e.x,  e.y)) + 2.0 * lum(uv + vec2(0.0,  e.y)) + lum(uv + vec2(e.x,  e.y));
    float g = clamp(length(vec2(gx, gy)) * 2.2, 0.0, 1.0);
    float scan = 0.85 + 0.15 * sin(client.y * 1.6 + uT * 6.0);
    float a = g * scan * uLines * smoothstep(h, h * 0.8, rq) * uS;
    gl_FragColor = vec4(vec3(0.42, 0.72, 1.0) * a, a);
    return;
  }
  float rs = (rq - h) * R / (R - h);               // the page squeezed out of the hole
  vec2 src = uPtr + dq / max(rq, 1e-3) * rs;
  vec4 col = texture2D(uSnap, (src - uOrigin) / uSnapSize);
  // whole page at the rim, torn into ever smaller pixels toward the hole
  float tear = smoothstep(h, h + (R - h) * 0.75, rq);
  float rad = C * mix(0.22, 0.78, tear);
  float dotm = smoothstep(rad, rad - 0.9, length(client - q));
  float a = dotm * edge * uS;
  gl_FragColor = vec4(col.rgb * a, a);
}`

const rgbaA = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1 }
const radiusOf = (cs, w, h) => { const v = cs.borderTopLeftRadius; const n = parseFloat(v) || 0; return v.endsWith('%') ? Math.min(w, h) * n / 100 : n }

// Repaint the page inside a client-space box: enough to look like the page.
function paint(g, x0, y0, W, H, skip) {
  g.save()
  g.clearRect(0, 0, W, H)
  g.fillStyle = getComputedStyle(document.body).backgroundColor
  g.fillRect(0, 0, W, H)
  const late = []
  const range = document.createRange()
  // nearest ancestor that clips its children (overflow other than visible)
  const clipMemo = new Map()
  const clipOf = el => {
    const p = el.parentElement
    if (!p || p === document.body) return null
    if (clipMemo.has(p)) return clipMemo.get(p)
    const cs = getComputedStyle(p)
    const up = clipOf(p) // clips nest: intersect with every clipping ancestor
    let c = up
    if (cs.overflow !== 'visible' || cs.overflowX !== 'visible') {
      const b = p.getBoundingClientRect()
      c = up ? { left: Math.max(b.left, up.left), top: Math.max(b.top, up.top), right: Math.min(b.right, up.right), bottom: Math.min(b.bottom, up.bottom) } : { left: b.left, top: b.top, right: b.right, bottom: b.bottom }
    }
    clipMemo.set(p, c)
    return c
  }
  const ink = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
  const draw = (el, r, cs) => {
    const c = clipOf(el)
    if (c) { g.save(); g.beginPath(); g.rect(c.left - x0, c.top - y0, Math.max(0, c.right - c.left), Math.max(0, c.bottom - c.top)); g.clip() }
    drawIn(el, r, cs)
    if (c) g.restore()
  }
  const drawIn = (el, r, cs) => {
    const x = r.left - x0, y = r.top - y0, w = r.width, h = r.height
    if (el.classList.contains('hero-mark')) { // the WebGL ST, as its outline
      const k = Math.min(w * 0.82 / MARK_BOX.w, h * 0.82 / MARK_BOX.h)
      g.save(); g.translate(x + w / 2 - (MARK_BOX.x + MARK_BOX.w / 2) * k, y + h / 2 - (MARK_BOX.y + MARK_BOX.h / 2) * k); g.scale(k, k)
      g.fillStyle = ink; g.fill(new Path2D(MARK_INK)); g.fillStyle = accent; g.fill(new Path2D(MARK_COMMA))
      g.restore(); return
    }
    const rad = radiusOf(cs, w, h)
    if (rgbaA(cs.backgroundColor) > 0) {
      g.fillStyle = cs.backgroundColor
      g.beginPath(); g.roundRect(x, y, w, h, rad); g.fill()
    }
    const bw = parseFloat(cs.borderTopWidth)
    if (bw > 0 && rgbaA(cs.borderTopColor) > 0 && cs.borderTopStyle !== 'none') {
      g.strokeStyle = cs.borderTopColor; g.lineWidth = bw
      g.beginPath(); g.roundRect(x + bw / 2, y + bw / 2, w - bw, h - bw, Math.max(0, rad - bw / 2)); g.stroke()
    }
    if (el.tagName === 'IMG' && el.complete && el.naturalWidth) {
      g.save(); g.beginPath(); g.roundRect(x, y, w, h, rad); g.clip()
      if (cs.filter && cs.filter !== 'none') g.filter = cs.filter
      const iw = el.naturalWidth, ih = el.naturalHeight
      if (cs.objectFit === 'cover') { const s = Math.max(w / iw, h / ih); g.drawImage(el, x + (w - iw * s) / 2, y + (h - ih * s) / 2, iw * s, ih * s) }
      else g.drawImage(el, x, y, w, h)
      g.restore()
    }
    // the element's own text
    let fontSet = false
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue
      if (!fontSet) {
        g.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
        if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing
        g.fillStyle = cs.color
        fontSet = true
      }
      const m = g.measureText('Hg')
      const asc = m.fontBoundingBoxAscent ?? parseFloat(cs.fontSize) * 0.8, desc = m.fontBoundingBoxDescent ?? parseFloat(cs.fontSize) * 0.2
      const s = n.textContent, re = /\S+/g
      let mt
      while ((mt = re.exec(s))) {
        range.setStart(n, mt.index); range.setEnd(n, mt.index + mt[0].length)
        const rc = range.getClientRects()[0]
        if (!rc || rc.right < x0 || rc.left > x0 + W || rc.bottom < y0 || rc.top > y0 + H) continue
        g.fillText(mt[0], rc.left - x0, rc.top - y0 + (rc.height - asc - desc) / 2 + asc)
      }
    }
  }
  for (const el of document.body.getElementsByTagName('*')) {
    if (skip(el)) continue
    const r = el.getBoundingClientRect()
    if (r.right < x0 || r.left > x0 + W || r.bottom < y0 || r.top > y0 + H || !r.width || !r.height) continue
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue
    const cs = getComputedStyle(el)
    if (cs.position === 'fixed' || cs.position === 'sticky') late.push([el, r, cs])
    else draw(el, r, cs)
  }
  for (const [el, r, cs] of late) draw(el, r, cs)
  g.restore()
}

// Where each note hides on its element: anywhere on it, fixed for the visit.
const spots = new WeakMap()
function spotFor(anchor) {
  let s = spots.get(anchor)
  if (!s) { s = { fx: 0.12 + Math.random() * 0.76, fy: 0.15 + Math.random() * 0.7 }; spots.set(anchor, s) }
  return s
}

// The whole page in X-ray, with every secret found so far shown where it hides.
const FULL_FRAG = `precision highp float;
varying vec2 v;
uniform sampler2D uSnap; uniform vec2 uRes; uniform float uT;
float lum(vec2 uv) { return dot(texture2D(uSnap, uv).rgb, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec2 e = 1.0 / uRes, uv = v, px = v * uRes;
  float gx = -lum(uv + vec2(-e.x, -e.y)) - 2.0 * lum(uv + vec2(-e.x, 0.0)) - lum(uv + vec2(-e.x, e.y))
           +  lum(uv + vec2( e.x, -e.y)) + 2.0 * lum(uv + vec2( e.x, 0.0)) + lum(uv + vec2( e.x, e.y));
  float gy = -lum(uv + vec2(-e.x, -e.y)) - 2.0 * lum(uv + vec2(0.0, -e.y)) - lum(uv + vec2(e.x, -e.y))
           +  lum(uv + vec2(-e.x,  e.y)) + 2.0 * lum(uv + vec2(0.0,  e.y)) + lum(uv + vec2(e.x,  e.y));
  float g = clamp(length(vec2(gx, gy)) * 2.2, 0.0, 1.0);
  float grid = (mod(px.x, 14.0) < 1.0 || mod(px.y, 14.0) < 1.0) ? 1.0 : 0.0;
  vec3 bg = mix(vec3(0.05, 0.078, 0.125), vec3(0.024, 0.031, 0.047), clamp(length(v - 0.5) * 1.4, 0.0, 1.0)) + vec3(0.47, 0.67, 1.0) * 0.06 * grid;
  float scan = 0.85 + 0.15 * sin(px.y * 1.6 + uT * 6.0);
  gl_FragColor = vec4(bg + vec3(0.42, 0.72, 1.0) * g * scan, 1.0);
}`

function fullView(skip) {
  const cv = document.createElement('canvas')
  cv.className = 'xray-full'
  cv.setAttribute('aria-hidden', 'true')
  const notes = document.createElement('div')
  notes.className = 'xray-notes'
  notes.setAttribute('aria-hidden', 'true')
  const gl = cv.getContext('webgl', { alpha: false, antialias: false })
  if (!gl) return null
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s }
  const prog = gl.createProgram()
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FULL_FRAG)); gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  const aLoc = gl.getAttribLocation(prog, 'a')
  gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0)
  const uRes = gl.getUniformLocation(prog, 'uRes'), uT = gl.getUniformLocation(prog, 'uT')
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
  document.body.append(cv, notes)

  const shot = document.createElement('canvas')
  const sg = shot.getContext('2d')
  let open = false, raf = 0, painted = 0, dirty = true, list = [], t0 = performance.now()
  const mineToo = el => el === cv || el === notes || notes.contains(el) || el.closest('.xray-toggle') !== null || skip(el)

  const collect = () => {
    const found = foundSecrets()
    list = allSecrets().filter(x => found.has(x.id))
    notes.replaceChildren(...list.map(x => { const d = document.createElement('div'); d.className = 'xray-note'; d.textContent = x.text; x.el = d; return d }))
  }
  const frame = now => {
    raf = 0
    if (!open) return
    const w = window.innerWidth, h = window.innerHeight
    if (cv.width !== w || cv.height !== h) { cv.width = shot.width = w; cv.height = shot.height = h; gl.viewport(0, 0, w, h); dirty = true }
    if ((dirty && now - painted > 60) || now - painted > 1500) {
      paint(sg, 0, 0, w, h, mineToo)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, shot)
      painted = now; dirty = false
    }
    gl.uniform2f(uRes, w, h); gl.uniform1f(uT, (now - t0) / 1000)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    for (const x of list) {
      const r = x.anchor.getBoundingClientRect(), sp = spotFor(x.anchor)
      const vis = r.bottom > -100 && r.top < h + 100 && r.width > 0
      x.el.style.display = vis ? 'block' : 'none'
      if (vis) x.el.style.transform = `translate3d(${r.left + r.width * sp.fx}px, ${r.top + r.height * sp.fy}px, 0) translate(-50%, -50%)`
    }
    raf = requestAnimationFrame(frame)
  }
  const onScroll = () => { dirty = true }
  return {
    get open() { return open },
    toggle(on = !open) {
      open = on
      document.documentElement.classList.toggle('xray-on', open)
      if (open) { collect(); dirty = true; painted = 0; window.addEventListener('scroll', onScroll, { passive: true, capture: true }); if (!raf) raf = requestAnimationFrame(frame) }
      else { window.removeEventListener('scroll', onScroll, { capture: true }); cancelAnimationFrame(raf); raf = 0 }
      return open
    },
    destroy() { this.toggle(false); cv.remove(); notes.remove() },
  }
}

// found secrets, kept per browser
const KEY = 'xray-found'
export const foundSecrets = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')) } catch { return new Set() } }
function markFound(id) {
  const f = foundSecrets()
  if (f.has(id)) return
  f.add(id)
  try { localStorage.setItem(KEY, JSON.stringify([...f])) } catch {}
  window.dispatchEvent(new CustomEvent('xray-found', { detail: f.size }))
  const ro = document.documentElement.lang === 'ro'
  const all = f.size >= SECRET_TOTAL
  const toast = document.createElement('div')
  toast.className = 'secret-toast'
  toast.setAttribute('role', 'status')
  toast.textContent = all
    ? (ro ? `Toate ${SECRET_TOTAL}. Bine, ești angajat. Stai, asta era replica mea.` : `All ${SECRET_TOTAL}. Fine, you’re hired. Wait, that’s my line.`)
    : (ro ? `Secret găsit · ${f.size} / ${SECRET_TOTAL}` : `Secret found · ${f.size} / ${SECRET_TOTAL}`)
  document.querySelectorAll('.secret-toast').forEach(t => t.remove())
  document.body.appendChild(toast)
  setTimeout(() => toast.remove(), all ? 7000 : 2600)
}

export default function XRay() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // the layer behind
    const back = document.createElement('div')
    back.className = 'xray'
    back.setAttribute('aria-hidden', 'true')
    back.innerHTML = '<div class="xray-secret"></div>'
    const xSecret = back.firstChild
    let lines = 1, linesTo = 1, hole = 0.52, holeTo = 0.52, anchor = null, secretId = null, seen = 0, last = performance.now()
    // the parting pixels in front
    const lens = document.createElement('canvas')
    lens.className = 'xray-lens'
    lens.setAttribute('aria-hidden', 'true')
    const dpr = Math.min(window.devicePixelRatio, 2)
    lens.width = lens.height = Math.ceil(2 * R * dpr)
    const gl = lens.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })
    if (!gl) return
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s }
    const prog = gl.createProgram()
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
    const aLoc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0)
    const U = n => gl.getUniformLocation(prog, n)
    const u = { origin: U('uOrigin'), size: U('uSnapSize'), ptr: U('uPtr'), s: U('uS'), t: U('uT'), texel: U('uTexel'), lines: U('uLines'), hole: U('uHole') }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
    gl.viewport(0, 0, lens.width, lens.height)
    document.body.append(back, lens)

    const snap = document.createElement('canvas')
    snap.width = snap.height = Math.ceil(SNAP * dpr)
    const sg = snap.getContext('2d', { willReadFrequently: false })
    const mine = el => el === back || el === lens || back.contains(el) || el.closest('.cursor, script, style, svg, canvas, .party-toast, .secret-toast, .xray-toggle, .xray-reset, .xray-notes') !== null

    // the whole-page X-ray, and the button that opens it
    const full = fullView(mine)
    const btn = document.createElement('button')
    btn.className = 'xray-toggle'
    btn.type = 'button'
    const label = () => {
      const ro = document.documentElement.lang === 'ro', n = foundSecrets().size
      btn.textContent = full?.open ? (ro ? 'Închide X-ray · Esc' : 'Close X-ray · Esc') : `X-ray · ${n} / ${SECRET_TOTAL}`
      reset.textContent = ro ? 'Ia-o de la capăt' : 'Start the hunt over'
      reset.hidden = !(full?.open && n > 0)
      btn.title = ro ? 'Vezi tot site-ul în X-ray și secretele găsite (tasta X)' : 'See the whole site in X-ray, with the secrets you found (key X)'
    }
    const flip = on => { if (!full) return; full.toggle(on); want = 0; label(); loop() }
    btn.addEventListener('click', () => flip())
    const reset = document.createElement('button')
    reset.className = 'xray-reset'
    reset.type = 'button'
    reset.addEventListener('click', () => {
      try { localStorage.removeItem(KEY) } catch {}
      window.dispatchEvent(new CustomEvent('xray-found', { detail: 0 }))
      flip(false)
    })
    const onKey = e => {
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'x' || e.key === 'X') flip()
      if (e.key === 'Escape' && full?.open) flip(false)
    }
    const onFound = () => label()
    if (full) { document.body.append(btn, reset); label(); window.addEventListener('keydown', onKey); window.addEventListener('xray-found', onFound) }

    const ptr = { x: -1e4, y: -1e4, in: false }
    let origin = { x: -1e9, y: -1e9 }, snapAt = 0, dirty = true
    let s = 0, want = 0, raf = 0, t0 = performance.now()

    const resnap = () => {
      origin = { x: ptr.x - SNAP / 2, y: ptr.y - SNAP / 2 }
      sg.setTransform(dpr, 0, 0, dpr, 0, 0)
      paint(sg, origin.x, origin.y, SNAP, SNAP, mine)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, snap)
      snapAt = performance.now(); dirty = false
    }

    let noteX = 0, noteY = 0
    const place = () => {
      const x = ptr.x - R, y = ptr.y - R
      lens.style.transform = back.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (anchor) { // the note sits still on its element; the lens only uncovers it
        const r = anchor.getBoundingClientRect()
        const spot = spotFor(anchor)
        noteX = r.left + r.width * spot.fx; noteY = r.top + r.height * spot.fy
        xSecret.style.transform = `translate3d(${noteX - x}px, ${noteY - y}px, 0) translate(-50%, -50%)`
      }
      back.style.opacity = Math.min(1, s * 1.4)
    }

    function tick(now) {
      raf = 0
      s += (want - s) * (want > s ? 0.14 : 0.2)
      if (s < 0.01 && want === 0) { s = 0; lens.style.display = back.style.display = 'none'; return }
      lens.style.display = back.style.display = 'block'
      const far = Math.max(Math.abs(ptr.x - (origin.x + SNAP / 2)), Math.abs(ptr.y - (origin.y + SNAP / 2))) > SNAP / 2 - R - 6
      if (dirty || far || now - snapAt > 900) resnap()
      gl.uniform2f(u.origin, origin.x, origin.y)
      gl.uniform2f(u.size, SNAP, SNAP)
      gl.uniform2f(u.ptr, ptr.x, ptr.y)
      gl.uniform1f(u.s, s)
      gl.uniform1f(u.t, (now - t0) / 1000)
      gl.uniform2f(u.texel, 1 / (SNAP * dpr), 1 / (SNAP * dpr))
      lines += (linesTo - lines) * 0.15; hole += (holeTo - hole) * 0.15
      gl.uniform1f(u.lines, lines)
      gl.uniform1f(u.hole, hole)
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      place()
      // found it: the hole has sat on the note for a moment
      const dt = now - last; last = now
      // only on purpose: the hole centred on the note and held there, not a cursor resting nearby
      if (anchor && s > 0.9 && Math.hypot(ptr.x - noteX, ptr.y - noteY) < 32) { seen += dt; if (seen > 900 && secretId) { markFound(secretId); secretId = null } }
      else seen = 0
      raf = requestAnimationFrame(tick) // the dots shimmer while the lens is open
    }
    const loop = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const onMove = e => {
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.in = true
      const t = e.target instanceof Element ? e.target : null
      const found = t && !t.closest(NO_LENS) ? secretAt(t) : null
      want = full?.open || !t || t.closest(NO_LENS) || t === btn ? 0 : found ? 1 : t.closest(CLICK) ? 0.55 : 1
      if ((found?.anchor ?? null) !== anchor) {
        anchor = found?.anchor ?? null
        secretId = found?.id ?? null; seen = 0
        xSecret.textContent = found?.text ?? ''
        back.classList.toggle('has-secret', !!found)
      }
      // something hidden here: a wider hole, the X-ray lines dimmed behind the note
      linesTo = found ? 0.18 : 1; holeTo = found ? 0.68 : 0.52
      loop()
    }
    const onOut = e => { if (!e.relatedTarget) { want = 0; loop() } }
    const onScroll = () => { dirty = true; loop() }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerout', onOut)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    window.addEventListener('resize', onScroll)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerout', onOut)
      window.removeEventListener('scroll', onScroll, { capture: true }); window.removeEventListener('resize', onScroll)
      back.remove(); lens.remove(); btn.remove(); reset.remove(); full?.destroy()
      window.removeEventListener('keydown', onKey); window.removeEventListener('xray-found', onFound)
    }
  }, [])
  return null
}

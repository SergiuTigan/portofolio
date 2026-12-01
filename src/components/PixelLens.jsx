// Whatever is under the cursor comes apart: the hovered image or block of
// text is swapped for a WebGL copy of itself, pixel for pixel, and around
// the pointer that copy breaks into dots that are pushed outward, opening a
// hole through to the page — the hero's ST effect, applied to the content.
// The original stays in place at opacity 0 (so links and clicks still work)
// and comes back as soon as the pointer leaves. Fine pointers only; touch
// and reduced motion never load it.
import { useEffect } from 'react'

const IMG = '.frame img, .about-photo img, .hero-who img'
const TEXT = 'h1, h2, h3, p, dt, dd, figcaption, .cl-name, .cl-one, .cl-period, .dock-name, .dock-kind, .side li span, .side li b, .earlier li b, .earlier li span, .stack-line'
const SKIP = '.demo-scope, form, dialog, .hdr, .hero-mark, .btn, button:not(.cl-row):not(.dock-item):not(.g-btn), input, textarea, select'

const VERT = `attribute vec2 a; varying vec2 v; void main() { v = a; gl_Position = vec4(a * 2.0 - 1.0, 0.0, 1.0); gl_Position.y *= -1.0; }`
const FRAG = `precision highp float;
varying vec2 v;
uniform sampler2D t; uniform vec2 uSize, uM; uniform float uS, uR, uCell; uniform vec4 uUv;
vec4 tex(vec2 p) { vec2 uv = p / uSize * uUv.xy + uUv.zw; return texture2D(t, uv); }
void main() {
  vec2 p = v * uSize;
  float r = length(p - uM);
  if (uS < 0.002 || r > uR) { gl_FragColor = tex(p); return; }
  vec2 q = (floor(p / uCell) + 0.5) * uCell;          // the dot this pixel belongs to
  vec2 dq = q - uM; float rq = length(dq);
  float h = uR * 0.36 * uS;                           // the hole
  if (rq < h) { gl_FragColor = vec4(0.0); return; }
  float rs = (rq - h) * uR / (uR - h);                // pixels squeezed out of the hole
  vec2 src = uM + dq / max(rq, 1e-3) * rs;
  float dotm = smoothstep(uCell * 0.5, uCell * 0.3, length(p - q));
  float k = uS * smoothstep(uR, uR * 0.6, r);          // crisp at the rim, dots inside
  gl_FragColor = mix(tex(p), tex(src) * dotm, k);
}`

// Paint a block of text into a canvas at exactly the place each word sits.
function rasterText(el, w, h, dpr) {
  const c = document.createElement('canvas')
  c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr)
  const g = c.getContext('2d')
  g.scale(dpr, dpr)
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
    const s = n.textContent
    const re = /\S+/g
    let mt
    while ((mt = re.exec(s))) {
      range.setStart(n, mt.index); range.setEnd(n, mt.index + mt[0].length)
      const rects = range.getClientRects()
      if (!rects.length) continue
      const rc = rects[0]
      g.fillText(mt[0], rc.left - box.left, rc.top - box.top + (rc.height - asc - desc) / 2 + asc)
    }
  }
  return c
}

// Intersection of the element's box with every clipping ancestor.
function clipFor(el) {
  let r = el.getBoundingClientRect()
  let top = r.top, left = r.left, right = r.right, bottom = r.bottom, radius = '0px'
  for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
    const cs = getComputedStyle(a)
    if (cs.overflow !== 'visible' || cs.overflowX !== 'visible') {
      const b = a.getBoundingClientRect()
      if (radius === '0px' && cs.borderRadius !== '0px') radius = cs.borderRadius
      top = Math.max(top, b.top); left = Math.max(left, b.left); right = Math.min(right, b.right); bottom = Math.min(bottom, b.bottom)
    }
  }
  return `inset(${Math.max(0, top - r.top)}px ${Math.max(0, r.right - right)}px ${Math.max(0, r.bottom - bottom)}px ${Math.max(0, left - r.left)}px round ${radius})`
}

export default function PixelLens() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = document.createElement('canvas')
    canvas.className = 'pixel-lens'
    canvas.setAttribute('aria-hidden', 'true')
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })
    if (!gl) return
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s }
    const prog = gl.createProgram()
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
    const aLoc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0)
    const U = name => gl.getUniformLocation(prog, name)
    const u = { size: U('uSize'), m: U('uM'), s: U('uS'), r: U('uR'), cell: U('uCell'), uv: U('uUv') }
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    document.body.appendChild(canvas)

    const dpr = Math.min(window.devicePixelRatio, 2)
    let cur = null // { el, hide, kind, uv, R, cell }
    let s = 0, want = 0, raf = 0
    const ptr = { x: -1, y: -1 }

    const release = () => {
      if (!cur) return
      cur.hide.style.opacity = cur.prevOpacity
      if (cur.parentPos !== null) cur.el.parentElement.style.position = cur.parentPos
      cur = null; s = 0
      canvas.style.display = 'none'
      document.body.appendChild(canvas)
    }

    // Images: the canvas sits right next to the <img> inside its own frame, so
    // whatever overlaps the image (a phone over a browser window) still does,
    // and the frame clips it. Text: the canvas floats over the block.
    const place = () => {
      const r = cur.el.getBoundingClientRect()
      if (cur.isImg) {
        canvas.style.left = cur.el.offsetLeft + 'px'
        canvas.style.top = cur.el.offsetTop + 'px'
      } else {
        canvas.style.left = r.left + window.scrollX + 'px'
        canvas.style.top = r.top + window.scrollY + 'px'
        canvas.style.clipPath = clipFor(cur.el)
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
      let uv = [1, 1, 0, 0]
      if (isImg) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el)
        if (cs.objectFit === 'cover') { // the same crop the browser shows
          const ia = el.naturalWidth / el.naturalHeight, ba = r.width / r.height
          uv = ia > ba ? [ba / ia, 1, (1 - ba / ia) / 2, 0] : [1, ia / ba, 0, (1 - ia / ba) / 2]
        }
      } else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, rasterText(el, r.width, r.height, dpr))
      }
      canvas.width = Math.ceil(r.width * dpr); canvas.height = Math.ceil(r.height * dpr)
      canvas.style.width = r.width + 'px'; canvas.style.height = r.height + 'px'
      canvas.style.borderRadius = isImg ? cs.borderRadius : '0'
      canvas.style.filter = isImg ? cs.filter : 'none'
      canvas.style.display = 'block'
      gl.viewport(0, 0, canvas.width, canvas.height)
      let parentPos = null
      if (isImg) {
        const par = el.parentElement
        if (getComputedStyle(par).position === 'static') { parentPos = par.style.position; par.style.position = 'relative' }
        canvas.style.clipPath = 'none'
        canvas.style.zIndex = 'auto' // paint in DOM order: later siblings stay on top
        par.insertBefore(canvas, el.nextSibling)
      } else { canvas.style.zIndex = '35'; document.body.appendChild(canvas) }
      cur = {
        el, isImg, parentPos, hide: el, prevOpacity: el.style.opacity, uv,
        R: isImg ? Math.min(150, Math.max(60, Math.min(r.width, r.height) * 0.45)) : Math.min(90, Math.max(46, parseFloat(cs.fontSize) * 1.6)),
        cell: isImg ? 5 : Math.max(2.5, parseFloat(cs.fontSize) / 7),
      }
      s = 0; want = 1
      place()
      draw()                     // first frame before the original disappears: no flash
      el.style.opacity = '0'
      loop()
    }

    function draw() {
      const r = place()
      gl.uniform2f(u.size, r.width, r.height)
      gl.uniform2f(u.m, ptr.x - r.left, ptr.y - r.top)
      gl.uniform1f(u.s, s)
      gl.uniform1f(u.r, cur.R)
      gl.uniform1f(u.cell, cur.cell)
      gl.uniform4f(u.uv, ...cur.uv)
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    function loop() { if (!raf) raf = requestAnimationFrame(tick) }
    function tick() {
      raf = 0
      if (!cur) return
      s += (want - s) * (want > s ? 0.16 : 0.22)
      if (want === 0 && s < 0.01) { release(); return }
      draw()
      if (Math.abs(want - s) > 0.002) loop()
    }

    const targetAt = e => {
      const t = e.target
      if (!(t instanceof Element) || t.closest(SKIP)) return null
      if (t.matches(IMG)) return t
      const img = t.closest('.frame, .about-photo')?.querySelector('img')
      if (img && img.matches(IMG)) return img
      const txt = t.closest(TEXT)
      return txt && !txt.querySelector('img, svg, canvas') ? txt : null // never hide a picture along with the text
    }

    const onMove = e => {
      ptr.x = e.clientX; ptr.y = e.clientY
      const t = targetAt(e)
      if (t && t !== cur?.el) begin(t)
      else if (!t && cur) want = 0
      else if (t) want = 1
      if (cur) { draw(); loop() }
    }
    const onScroll = () => { if (cur) { want = 0; loop() } }
    const onLeave = e => { if (!e.relatedTarget && cur) { want = 0; loop() } }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true, capture: true }) // also galleries scrolling sideways
    document.addEventListener('pointerout', onLeave)

    return () => {
      release(); cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll, { capture: true })
      document.removeEventListener('pointerout', onLeave)
      canvas.remove()
    }
  }, [])
  return null
}

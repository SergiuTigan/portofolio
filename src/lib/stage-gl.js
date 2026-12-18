// The hero's 3D scene: the ST mark machined from aluminium, which turns, lies
// down and becomes the lid of an exploded view of the stack every product runs
// on. Loaded after the page content (dynamic import), driven by scroll progress.
import {
  WebGLRenderer, Scene, MeshStandardMaterial, PerspectiveCamera, Group, Mesh, MeshPhysicalMaterial, MeshBasicMaterial,
  ExtrudeGeometry, Box3, Vector3, PMREMGenerator, DirectionalLight, LineSegments, EdgesGeometry,
  BoxGeometry, LineBasicMaterial, PlaneGeometry, CanvasTexture, SphereGeometry, CylinderGeometry,
  SRGBColorSpace, ACESFilmicToneMapping,
} from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { MARK_INK, MARK_COMMA } from '../Logo.jsx'
import { clamp, range, ease, smooth, lerp } from './scroll.js'

export const LAYERS = [
  ['API', 'NestJS · Prisma · PostgreSQL', null],
  ['Web', 'Next.js', '/shots/horae/dashboard-800.webp'],
  ['iOS', 'SwiftUI', '/shots/alfred/ios-today-400.webp'],
  ['Android', 'Kotlin · Compose', '/shots/horae/mobile-orders-400.webp'],
  ['Webhooks', 'WooCommerce · eBriza', null],
]
const PW = 2.6, PD = 1.7, GAP = 0.62

const textures = []
let upload = null
function faceTexture(src, i) {
  const cv = document.createElement('canvas')
  cv.width = 1024; cv.height = Math.round(1024 * PD / PW)
  const x = cv.getContext('2d')
  x.fillStyle = '#fbfbf9'; x.fillRect(0, 0, cv.width, cv.height)
  const t = new CanvasTexture(cv)
  t.colorSpace = SRGBColorSpace; t.anisotropy = 4
  textures.push(t)
  if (!src) {
    const lines = i === 0
      ? ['POST  /orders            201', 'tenant  lumiere         scoped', 'GET   /stock/lots        200', 'PATCH /tasks/42          200', 'WS    task.updated  →  4 clients']
      : ['woo.order.created   → /webhooks/woo', 'signature           ok', 'ebriza.sale         → /webhooks/ebriza', 'sync                every 15 min']
    x.font = '500 27px "Geist Mono", ui-monospace, monospace'
    lines.forEach((s, k) => { x.fillStyle = k === lines.length - 1 ? '#d6303f' : '#6b6e76'; x.fillText(s, 60, 112 + k * 62) })
    t.needsUpdate = true
    return t
  }
  const im = new Image()
  im.onload = () => {
    const ar = im.width / im.height, H = cv.height * 0.86, W = Math.min(cv.width * 0.9, H * ar), h = W / ar
    const y = (cv.height - h) / 2
    x.drawImage(im, (cv.width - W) / 2, y, W, h)
    if (ar < 1) { x.drawImage(im, (cv.width - W) / 2 - W * 1.15, y + 20, W, h); x.drawImage(im, (cv.width - W) / 2 + W * 1.15, y + 20, W, h) }
    t.needsUpdate = true
    upload?.(t)
  }
  im.src = src
  return t
}

export function createStage({ canvas, labels }) {
  textures.length = 0
  const R = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  // a full-screen canvas at 3x is 9x the pixels for no visible gain: cap it
  const dpr = () => Math.min(window.innerWidth < 720 ? 1.5 : 1.75, window.devicePixelRatio || 1)
  R.setPixelRatio(dpr())
  R.outputColorSpace = SRGBColorSpace
  R.toneMapping = ACESFilmicToneMapping
  R.toneMappingExposure = 1.0
  // reading the shader log forces the driver to finish compiling right now (a ~900 ms freeze)
  R.debug.checkShaderErrors = false
  // screens that arrive later go to the GPU right away, not on the frame they first show
  upload = t => { try { R.initTexture(t) } catch { /* ignore */ } }

  const scene = new Scene()
  const pm = new PMREMGenerator(R)
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
  const cam = new PerspectiveCamera(30, 1, 0.1, 100)
  const world = new Group()
  scene.add(world)

  // the mark, extruded and bevelled like a machined part
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${MARK_INK}"/><path d="${MARK_COMMA}"/></svg>`)
  const alu = new MeshPhysicalMaterial({ color: 0xc9ccd2, metalness: 1, roughness: 0.24, clearcoat: 0.5, clearcoatRoughness: 0.25 })
  const red = new MeshPhysicalMaterial({ color: 0xe0303f, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 })
  const mark = new Group()
  data.paths.forEach((p, k) => {
    const g = new ExtrudeGeometry(SVGLoader.createShapes(p), { depth: 16, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.4, bevelSegments: 4, curveSegments: 16 })
    mark.add(new Mesh(g, k === 0 ? alu : red))
  })
  const c = new Box3().setFromObject(mark).getCenter(new Vector3())
  mark.children.forEach(m => m.geometry.translate(-c.x, -c.y, -c.z))
  const S = 1 / 58
  mark.scale.set(S, -S, S) // svg y points down
  const lid = new Group()
  lid.add(mark)
  world.add(lid)

  // the plates, real screens on top (one shared, cheaper material)
  const plateMat = new MeshStandardMaterial({ color: 0xf4f4f2, metalness: 0.15, roughness: 0.5 })
  const plates = LAYERS.map(([, , src], i) => {
    const g = new Group()
    g.add(new Mesh(new RoundedBoxGeometry(PW, 0.08, PD, 4, 0.035), plateMat))
    const face = new Mesh(new PlaneGeometry(PW * 0.96, PD * 0.94), new MeshBasicMaterial({ map: faceTexture(src, i), toneMapped: false }))
    face.rotation.x = -Math.PI / 2
    face.position.y = 0.042
    g.add(face)
    g.add(new LineSegments(new EdgesGeometry(new BoxGeometry(PW, 0.08, PD)), new LineBasicMaterial({ color: i === 0 ? 0xd6303f : 0xb9bbc1, transparent: true, opacity: i === 0 ? 0.9 : 0.7 })))
    g.visible = false
    world.add(g)
    return g
  })

  // requests travelling from the API to the clients
  const packets = Array.from({ length: 10 }, (_, k) => {
    const m = new Mesh(new SphereGeometry(0.035, 12, 12), new MeshBasicMaterial({ color: 0xd6303f }))
    m.userData = { lane: 1 + (k % 4), off: k / 10, x: (k % 2 ? 1 : -1) * (0.4 + 0.25 * (k % 3)) }
    m.visible = false
    world.add(m)
    return m
  })
  const beam = new Mesh(new CylinderGeometry(0.006, 0.006, 1, 6), new MeshBasicMaterial({ color: 0xd6303f, transparent: true, opacity: 0.35 }))
  beam.visible = false
  world.add(beam)

  const labEls = LAYERS.map(([a, b]) => {
    const d = document.createElement('div')
    d.className = 'lab'
    const bb = document.createElement('b'); bb.textContent = a
    const sp = document.createElement('span'); sp.textContent = b
    d.append(bb, sp)
    labels.appendChild(d)
    return d
  })

  const key = new DirectionalLight(0xffffff, 1.5); key.position.set(3, 4, 5); scene.add(key)
  const rim = new DirectionalLight(0xffd4d8, 0.7); rim.position.set(-4, 1, -3); scene.add(rim)

  let W = 0, H = 0, tx = 0, ty = 0
  const size = () => {
    W = canvas.clientWidth; H = canvas.clientHeight
    R.setPixelRatio(dpr())
    R.setSize(W, H, false)
    cam.aspect = W / Math.max(1, H)
    cam.updateProjectionMatrix()
  }
  size()
  window.addEventListener('resize', size)
  const v = new Vector3()
  const N = LAYERS.length

  // p: scroll progress through the stage, 0..1. mx/my: pointer, −0.5..0.5
  function render(t, p, mx, my, still) {
    const narrow = W < 720
    // 0–.1 hero · .1–.42 the mark turns and lies down · .3–.78 the stack explodes · .5–.9 requests flow · .9–1 it sinks away
    const turn = smooth(range(p, 0.1, 0.42)), boom = ease(range(p, 0.3, 0.78)), out = smooth(range(p, 0.9, 1))
    const nx = lerp(tx, still ? 0 : mx, 0.06), ny = lerp(ty, still ? 0 : my, 0.06)
    settle = Math.abs(nx - tx) + Math.abs(ny - ty)
    tx = nx; ty = ny
    const idle = still ? 0 : Math.sin(t / 2400) * 0.06

    const camR = lerp(narrow ? 17 : 7.2, narrow ? 17.5 : 10, turn), camY = lerp(0.2, 4.4, turn), camA = lerp(0, 0.62, turn) + out * 0.5
    cam.position.set(Math.sin(camA) * camR, camY + out * 3, Math.cos(camA) * camR)
    cam.lookAt(0, lerp(0, 0.3, turn), 0)
    world.position.x = narrow ? 0 : lerp(1.7, 1.4, turn)
    world.position.y = (narrow ? lerp(2.3, 0.7, turn) : 0) - out * 2

    lid.rotation.set(lerp(ty * 0.35 + idle * 0.4, -Math.PI / 2, turn), lerp(tx * 0.6 + idle, 0, turn) + out * 1.2, 0)
    lid.position.y = lerp(0, 0.33 + boom * (N - 1) * GAP, turn)
    lid.scale.setScalar(lerp(1, 0.6, turn))
    cam.updateMatrixWorld(); world.updateMatrixWorld()

    plates.forEach((g, i) => {
      g.visible = turn > 0.02
      const k = ease(range(p, 0.32 + i * 0.05, 0.6 + i * 0.05))
      g.position.y = lerp(0.5, (N - 1 - i) * GAP, k) * boom - (1 - boom) * 0.2
      g.scale.setScalar(lerp(0.55, 1, k))
      g.rotation.y = (1 - k) * 0.6
      v.set(PW / 2 + 0.05, g.position.y, 0).applyMatrix4(world.matrixWorld).project(cam)
      const L = labEls[i]
      const o = (range(p, 0.45 + i * 0.05, 0.53 + i * 0.05) * (1 - range(p, 0.9, 0.95))).toFixed(3)
      if (L._o !== o) { L._o = o; L.style.opacity = o }
      if (o !== '0.000') {
        const tr = `translate3d(${((v.x * 0.5 + 0.5) * W + 8).toFixed(1)}px,${((-v.y * 0.5 + 0.5) * H - 10).toFixed(1)}px,0)`
        if (L._t !== tr) { L._t = tr; L.style.transform = tr }
      }
    })

    const flow = range(p, 0.5, 0.56) * (1 - range(p, 0.88, 0.92))
    beam.visible = flow > 0
    beam.scale.y = (N - 1) * GAP
    beam.position.y = (N - 1) * GAP / 2
    beam.material.opacity = 0.35 * flow
    packets.forEach(m => {
      m.visible = flow > 0
      const u = ((t / 1600) + m.userData.off) % 1
      m.position.set(m.userData.x * flow, lerp((N - 1) * GAP, (N - 1 - m.userData.lane) * GAP, u), 0.2)
      m.scale.setScalar(flow * (1 - Math.abs(u - 0.5)))
    })

    const co = clamp(1 - out * 0.9).toFixed(3)
    if (canvas._o !== co) { canvas._o = co; canvas.style.opacity = co }
    R.render(scene, cam)
  }

  // true while the pointer lag (tx/ty) is still catching up
  let settle = 0
  const settling = () => settle > 0.0005

  function dispose() {
    window.removeEventListener('resize', size)
    labEls.forEach(l => l.remove())
    R.dispose()
  }

  // compile the shaders off the main thread where the driver allows it, so the
  // first frame doesn't freeze the page
  // everything is compiled while visible (hidden meshes would compile on first sight, mid-scroll)
  const hidden = [...plates, ...packets, beam]
  hidden.forEach(o => { o.visible = true })
  const ready = (R.compileAsync ? R.compileAsync(scene, cam).catch(() => {}) : Promise.resolve())
    .then(() => { textures.forEach(t => R.initTexture(t)); hidden.forEach(o => { o.visible = false }) })

  return { render, dispose, settling, ready }
}

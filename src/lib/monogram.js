import { ExtrudeGeometry, Group, Mesh, OrthographicCamera, Scene, ShaderMaterial, WebGLRenderer } from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { MARK_INK, MARK_COMMA } from '../Logo.jsx'

// Analytic studio reflections: no HDR download, environment bake or post-processing.
const vertexShader = `
  varying vec3 n;
  varying vec3 p;
  void main() {
    n = normalMatrix * normal;
    vec4 point = modelViewMatrix * vec4(position, 1.);
    p = point.xyz;
    gl_Position = projectionMatrix * point;
  }
`
const fragmentShader = `
  varying vec3 n;
  varying vec3 p;
  uniform bool enamel;
  void main() {
    vec3 normal = normalize(n);
    vec3 r = reflect(normalize(vec3(p.xy * .006, -1.)), normal);
    float v = r.y + .48 * r.x + .13 * r.z;
    float light = smoothstep(-.48, .08, v) * (1. - smoothstep(.08, .3, v));
    float strip = 1. - smoothstep(.01, .13, abs(v + .49));
    float rim = pow(1. - abs(normal.z), 2.);
    vec3 metal = mix(vec3(.05,.042,.05), vec3(.96,.83,.69), light);
    metal += vec3(.52,.54,.6) * smoothstep(.28,.82,v);
    metal += vec3(.55,.21,.13) * max(0.,-r.x) * rim;
    vec3 red = mix(vec3(.25,.004,.018), vec3(1.,.085,.035), .3 + .7 * light);
    vec3 color = (enamel ? red : metal) + strip * .62 + rim * .14;
    gl_FragColor = vec4(color,1.);
    #include <colorspace_fragment>
  }
`

export function mount(canvas) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context })
  const scene = new Scene()
  const camera = new OrthographicCamera(-83, 83, 83, -83, 1, 400)
  camera.position.z = 200
  const mark = new Group()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${MARK_INK}"/><path d="${MARK_COMMA}"/></svg>`
  new SVGLoader().parse(svg).paths.forEach((path, i) => {
    const depth = i ? 15 : 21
    const geometry = new ExtrudeGeometry(SVGLoader.createShapes(path), {
      depth, bevelThickness: 1.8, bevelSize: 1, bevelSegments: 6, curveSegments: 18,
    })
    geometry.translate(-63, 29, -depth / 2)
    const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms: { enamel: { value: i === 1 } } })
    mark.add(new Mesh(geometry, material))
  })
  mark.scale.y = -1
  scene.add(mark)

  const hero = canvas.closest('.intro')
  let frame = 0, visible = false, x = 0, y = 0, scroll = 0
  mark.rotation.set(.36, -.85, .1)
  const draw = () => {
    frame = 0
    if (!visible || context.isContextLost()) return
    const dx = .16 + y * .26 - scroll * .22 - mark.rotation.x
    const dy = -.36 + x * .44 + scroll * .6 - mark.rotation.y
    mark.rotation.x += dx * .12
    mark.rotation.y += dy * .12
    renderer.render(scene, camera)
    canvas.classList.add('ready')
    if (Math.abs(dx) + Math.abs(dy) > .001) request()
  }
  const request = () => {
    if (!frame && visible) frame = requestAnimationFrame(draw)
  }
  const move = event => {
    const box = hero.getBoundingClientRect()
    x = (event.clientX - box.left) / box.width * 2 - 1
    y = (event.clientY - box.top) / box.height * 2 - 1
    request()
  }
  const reset = () => { x = y = 0; request() }
  const onScroll = () => {
    if (!visible) return
    scroll = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight))
    request()
  }
  const resize = new ResizeObserver(() => {
    const size = Math.round(canvas.clientWidth * Math.min(Math.max(window.devicePixelRatio, 1), 2))
    renderer.setSize(size, size, false)
    onScroll()
  })
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    onScroll()
  })
  const lost = () => canvas.classList.remove('ready')
  resize.observe(canvas)
  intersection.observe(canvas)
  window.addEventListener('scroll', onScroll, { passive: true })
  hero.addEventListener('pointermove', move)
  hero.addEventListener('pointerleave', reset)
  hero.addEventListener('pointercancel', reset)
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', request)
  return () => {
    cancelAnimationFrame(frame)
    intersection.disconnect()
    resize.disconnect()
    window.removeEventListener('scroll', onScroll)
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerleave', reset)
    hero.removeEventListener('pointercancel', reset)
    canvas.removeEventListener('webglcontextlost', lost)
    canvas.removeEventListener('webglcontextrestored', request)
    lost()
    mark.children.forEach(mesh => { mesh.geometry.dispose(); mesh.material.dispose() })
    renderer.dispose()
  }
}

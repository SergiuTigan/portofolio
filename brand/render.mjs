// Renders the brand PNGs from the SVG sources: favicons, apple-touch-icon,
// the OG card and large exports. Run: node brand/render.mjs (needs playwright).
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url))
const pub = join(here, '..', 'public'), out = join(here, 'export')
mkdirSync(out, { recursive: true })
const svg = n => readFileSync(join(here, n), 'utf8')
const b = await chromium.launch()
async function png(html, w, h, path, transparent = false) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  await p.setContent(`<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600&family=Geist+Mono:wght@400&display=swap" rel="stylesheet"><style>html,body{margin:0;width:${w}px;height:${h}px;${transparent ? 'background:transparent' : ''}}svg{display:block;width:100%;height:100%}</style></head><body>${html}</body></html>`, { waitUntil: 'networkidle' })
  await p.screenshot({ path, omitBackground: transparent })
  await p.close()
}
const tile = svg('tile-dark.svg')
// favicons: full-bleed rounded tile, transparent corners
for (const s of [32, 64, 512]) await png(tile, s, s, join(pub, `favicon-${s}.png`), true)
// apple-touch-icon: iOS rounds it itself, so a square tile with no radius
await png(tile.replace('rx="28"', 'rx="0"'), 180, 180, join(pub, 'apple-touch-icon.png'))
// large exports
await png(tile, 2048, 2048, join(out, 'tile-dark-2048.png'), true)
await png(svg('tile-light.svg'), 2048, 2048, join(out, 'tile-light-2048.png'), true)
await png(`<div style="padding:160px;box-sizing:border-box;width:100%;height:100%">${svg('mark-ink.svg')}</div>`, 2048, 1736, join(out, 'mark-ink-2048.png'), true)
await png(`<div style="padding:160px;box-sizing:border-box;width:100%;height:100%">${svg('mark-white.svg')}</div>`, 2048, 1736, join(out, 'mark-white-2048.png'), true)
// OG card
await png(`<div style="width:1200px;height:630px;background:#F3F4F6;color:#15171C;font-family:Geist;display:grid;grid-template-columns:300px 1fr;align-items:center;gap:72px;padding:0 96px;box-sizing:border-box">
  <div style="width:300px;height:300px">${tile}</div>
  <div><div style="font-size:72px;font-weight:600;letter-spacing:-0.035em;line-height:1">Sergiu Țigan</div>
  <div style="font-size:32px;color:#5B606B;margin-top:20px;line-height:1.35">Senior frontend engineer.<br>Builds and runs whole products.</div>
  <div style="font-family:'Geist Mono';font-size:24px;margin-top:40px;color:#15171C">sergiu.tigan.dev</div></div></div>`, 1200, 630, join(pub, 'og.png'))
await b.close()
console.log('ok')

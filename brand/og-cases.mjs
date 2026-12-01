// One social card per case study → public/og/<id>.png (1200×630).
// Products show a real screenshot; client work (NDA) shows the mark.
// Run with Playwright available: `npx -y -p playwright node brand/og-cases.mjs`.
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { CASES } from '../src/data.js'

const root = new URL('..', import.meta.url).pathname
const shots = JSON.parse(readFileSync(join(root, 'src/shots.json'), 'utf8'))
const tile = readFileSync(join(root, 'brand/tile-dark.svg'), 'utf8')
mkdirSync(join(root, 'public/og'), { recursive: true })
const clip = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:—–-]\s*$/, '') + '…'
const dataUri = p => 'data:image/webp;base64,' + readFileSync(join(root, 'public', p)).toString('base64')

const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1200, height: 630 } })
for (const c of CASES) {
  const list = shots[c.id] || []
  const shot = list.find(s => s.hero === 'main') || list.find(s => s.kind !== 'phone') || list[0]
  const visual = shot
    ? (shot.kind === 'phone'
      ? `<img src="${dataUri(shot.src)}" style="height:560px;border-radius:44px;border:10px solid #15171c;box-shadow:0 30px 60px -20px rgba(0,0,0,.45)">`
      : `<div style="width:640px;border-radius:14px;overflow:hidden;border:1px solid #dcdfe4;box-shadow:0 30px 60px -24px rgba(21,23,28,.45)"><div style="height:26px;background:#f3f4f6;border-bottom:1px solid #dcdfe4"></div><img src="${dataUri(shot.src)}" style="display:block;width:100%"></div>`)
    : `<div style="width:300px;height:300px">${tile}</div>`
  await page.setContent(`<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600&family=Geist+Mono:wght@400&display=swap" rel="stylesheet"></head>
  <body style="margin:0;width:1200px;height:630px;background:#f3f4f6;color:#15171c;font-family:Geist;overflow:hidden;position:relative">
    <div style="position:absolute;left:72px;top:64px;width:${shot ? 420 : 640}px">
      <div style="font-family:'Geist Mono';font-size:22px;color:#5b606b">${c.own ? 'Product' : 'Client work'} · case study</div>
      <div style="font-size:${c.client.length > 18 ? 58 : 76}px;font-weight:600;letter-spacing:-0.035em;line-height:1;margin-top:22px">${c.client}</div>
      <div style="font-size:26px;line-height:1.38;color:#5b606b;margin-top:26px">${clip(c.oneLiner.en, shot ? 120 : 150)}</div>
    </div>
    <div style="position:absolute;left:72px;bottom:56px;display:flex;align-items:center;gap:16px">
      <div style="width:52px;height:52px">${tile}</div>
      <div style="font-family:'Geist Mono';font-size:22px">sergiu.tigan.dev</div>
    </div>
    <div style="position:absolute;${shot ? (shot.kind === 'phone' ? 'right:110px;top:35px' : 'right:-60px;top:110px') : 'right:110px;top:165px'}">${visual}</div>
  </body></html>`, { waitUntil: 'networkidle' })
  await page.screenshot({ path: join(root, 'public/og', c.id + '.png') })
  console.log('og', c.id)
}
await b.close()

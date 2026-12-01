// Renders cv/resume.html to public/Sergiu_Tigan_CV.pdf (A4, 2 pages).
// Run with Playwright available, e.g. `npx -y -p playwright node brand/cv.mjs`.
import { chromium } from 'playwright'
const root = new URL('..', import.meta.url).pathname
const src = root + 'cv/resume.html'
const b = await chromium.launch()
const p = await b.newPage()
await p.goto('file://' + src, { waitUntil: 'networkidle' })
await p.evaluate(() => document.fonts.ready)
await p.pdf({ path: root + 'public/Sergiu_Tigan_CV.pdf', format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } })
await b.close()

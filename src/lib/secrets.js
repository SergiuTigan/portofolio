// What is written behind the page. The pixel lens opens a hole in whatever is
// under the cursor; these are what show through it.
const ro = () => document.documentElement.lang === 'ro'

const PRODUCT = {
  horae: ['WHERE org_id = $tenant', 'every query, every time', 'FIFO lots, no regrets'],
  alfred: ['135 tools, 0 guesses', 'encrypted before the database sees it', 'yes, it reminds me to drink water'],
  jobcheck: ['verdict: apply ✓', 'on-site only? skip.', 'researched before you blinked'],
  dobby: ['Thursday lunch → passed to a colleague', '~250 people fed', 'the Excel goes in, lunch comes out'],
  ironpulse: ['no signal in the gym? fine.', 'set 3 of 4 · rest 90s', 'offline first, sync later'],
  exadel: ['micro-frontend, macro patience'],
  mtd: ['five brands, one frontend engineer'],
  she: ['tax season, but make it Angular'],
  be: ['drag, drop, PDF'],
  platform: ['ten brands, one design system'],
}
const PRODUCT_RO = {
  horae: ['WHERE org_id = $tenant', 'la fiecare query', 'loturi FIFO, fără regrete'],
  alfred: ['135 de tool-uri, 0 ghicit', 'criptat înainte să-l vadă baza de date', 'da, îmi amintește să beau apă'],
  jobcheck: ['verdict: aplic ✓', 'doar on-site? trec.', 'cercetat până clipești'],
  dobby: ['prânzul de joi → dat unui coleg', '~250 de oameni hrăniți', 'intră Excelul, iese prânzul'],
  ironpulse: ['fără semnal în sală? nicio problemă.', 'seria 3 din 4 · pauză 90s', 'offline întâi, sync după'],
}

const GENERIC = [
  'you found a hole in the page',
  'nothing to see here. except this.',
  'hand-made, no templates were harmed',
  'Cluj-Napoca · 46.77°N 23.59°E',
  'ctrl+z will not fix this',
  'hire me and I will patch the hole',
  'there is more behind the pixels',
  '↑ ↑ ↓ ↓ ← → ← → B A',
]
const GENERIC_RO = [
  'ai găsit o gaură în pagină',
  'nimic de văzut aici. în afară de asta.',
  'făcut de mână, fără template-uri',
  'Cluj-Napoca · 46.77°N 23.59°E',
  'ctrl+z nu repară asta',
  'angajează-mă și repar gaura',
  'mai e ceva în spatele pixelilor',
  '↑ ↑ ↓ ↓ ← → ← → B A',
]

let n = 0
export function secretFor(el) {
  const r = ro()
  if (el.closest('.about-photo')) return { text: r ? 'da, chiar eu sunt. salută-mă: sergiu@tigan.dev' : 'yes, that is really me. say hi: sergiu@tigan.dev', dark: true }
  if (el.closest('.hero-who')) return { text: '👋', dark: true }
  const id = el.closest('[data-product]')?.dataset.product
    || el.closest('[id^="p-"]')?.id.replace(/^p-/, '').replace(/-h$/, '')
    || (location.pathname.match(/^\/work\/([^/]+)/) || [])[1]
  const lines = id && ((r && PRODUCT_RO[id]) || PRODUCT[id])
  const isImg = el.tagName === 'IMG'
  if (lines && isImg) return { text: lines[n++ % lines.length], dark: true }
  const g = r ? GENERIC_RO : GENERIC
  return { text: g[n++ % g.length], dark: isImg }
}

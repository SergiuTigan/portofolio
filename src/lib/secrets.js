// What is written behind the page. The pixel lens opens a hole in whatever is
// under the cursor and one of these shows through, centred in the hole.
// A shuffled bag: nothing repeats until everything has been seen.
// Keep lines short (about 18 characters) — they have to fit in the hole.

const ro = () => document.documentElement.lang === 'ro'
const T = (en, r) => ({ en, ro: r ?? en })

let found = 0
const hour = () => new Date().getHours()
const day = () => new Date().toLocaleDateString(ro() ? 'ro-RO' : 'en-GB', { weekday: 'long' })
const dark = () => window.matchMedia('(prefers-color-scheme: dark)').matches

const GENERIC = [
  T('you found\na hole\nin the page', 'ai găsit\no gaură\nîn pagină'),
  T('ctrl + z\nwon’t fix\nthis one', 'ctrl + z\nnu repară\nasta'),
  T('hire me and\nI’ll patch\nthe hole', 'angajează-mă\nși repar\ngaura'),
  T('there is\nalways more\nbehind pixels', 'mereu e ceva\nîn spatele\npixelilor'),
  T('$ git blame\n→ sergiu', '$ git blame\n→ sergiu'),
  T('$ rm -rf\n  doubts/', '$ rm -rf\n  îndoieli/'),
  T('> npm run\n  hire-me', '> npm run\n  angajează'),
  T('404\nexcuse\nnot found', '404\nscuză\nnegăsită'),
  T('it works\non my\nmachine ✓', 'merge\npe mașina\nmea ✓'),
  T('this page\nhas 0\ndependencies\non templates', 'pagina asta\nare 0\ndependențe\nde template'),
  T('Cluj-Napoca\n46.77°N\n23.59°E'),
  T('made with\nGeist, three.js\nand stubbornness', 'făcut cu\nGeist, three.js\nși încăpățânare'),
  T('psst.\ntry the\nKonami code', 'psst.\nîncearcă\ncodul Konami'),
  T('↑↑↓↓←→←→\nB A'),
  T('the cursor\nis a +\nbecause I add\nthings', 'cursorul\ne un +\npentru că\nadaug lucruri'),
  T('fun fact:\nthe comma in Ț\nis the logo', 'fun fact:\nvirgula din Ț\ne logo-ul'),
  T('every pixel\nhere was\nplaced on\npurpose', 'fiecare pixel\na fost pus\ncu intenție'),
  T('no cookies.\nno trackers.\njust pixels.', 'fără cookies.\nfără trackere.\ndoar pixeli.'),
  T('if you read\nthis, you\nhover a lot', 'dacă citești\nasta, dai\nmult hover'),
  T('one person.\nfive products.\nzero templates.', 'un om.\ncinci produse.\nzero template-uri.'),
  T('// TODO:\n// get hired', '// TODO:\n// angajat'),
  T('while(alive)\n  ship()', 'while(viu)\n  livrez()'),
  T('Angular\nsince v2.\nstill here.', 'Angular\nde la v2.\nîncă aici.'),
  T('signals >\nzone.js\n(sorry, zone)', 'signals >\nzone.js\n(scuze, zone)'),
  T('tabs or\nspaces?\nprettier.', 'tab-uri sau\nspații?\nprettier.'),
  T('coffee ☕\n→ code\n→ coffee', 'cafea ☕\n→ cod\n→ cafea'),
  T('the bug\nwas in\nprod. again.\n(fixed)', 'bug-ul era\nîn prod.\niar.\n(reparat)'),
  T('fixed it\nat 7 a.m.\nin a pastry\nkitchen', 'reparat\nla 7 dimineața\nîntr-o\ncofetărie'),
  T('  /\\_/\\\n ( o.o )\n  > ^ <\nmeow.'),
  T(' (  )\n  ) (\n.______.\n|      |]\n\\______/\ncoffee.exe', ' (  )\n  ) (\n.______.\n|      |]\n\\______/\ncafea.exe'),
  T('┌─────┐\n│ S Ț │\n└─────┘\nyou found\nthe logo', '┌─────┐\n│ S Ț │\n└─────┘\nai găsit\nlogo-ul'),
  T('[▓▓▓▓▓░░]\nloading\nmotivation', '[▓▓▓▓▓░░]\nse încarcă\nmotivația'),
  T('¯\\_(ツ)_/¯\nworks\nanyway', '¯\\_(ツ)_/¯\nmerge\noricum'),
  T('(╯°□°)╯︵ ┻━┻\nmerge\nconflict', '(╯°□°)╯︵ ┻━┻\nconflict\nde merge'),
  T('there is\nno spoon.\nonly pixels.', 'nu există\nlingură.\ndoar pixeli.'),
  T('hello,\nrecruiter 👋\nyes, I can\nstart soon', 'salut,\nrecruiter 👋\nda, pot\nîncepe curând'),
  T('the real\nportfolio\nwas the holes\nwe made\nalong the way', 'adevăratul\nportofoliu\nau fost\ngăurile făcute\npe drum'),
  T('42', '42'),
  T('sudo make\nme a\nsandwich', 'sudo fă-mi\no\nsandviș'),
  T('git commit\n-m "magic"', 'git commit\n-m "magie"'),
  // dynamic ones
  () => T(`it is ${hour()}:00.\n${hour() >= 23 || hour() < 6 ? 'go to sleep.' : 'good time\nto hire.'}`, `e ora ${hour()}.\n${hour() >= 23 || hour() < 6 ? 'du-te la\nculcare.' : 'moment bun\nde angajat.'}`),
  () => T(`happy\n${day()}`, `${day()}\nfericită`),
  () => T(dark() ? 'dark mode.\nexcellent\ntaste.' : 'light mode?\nbold.\nI respect it.', dark() ? 'dark mode.\ngust\nexcelent.' : 'light mode?\ncurajos.\nrespect.'),
  () => T(`secret\nnº ${found}\nkeep going`, `secretul\nnr. ${found}\ncontinuă`),
  () => T(`${window.innerWidth}px wide.\nlooks good\non you.`, `${window.innerWidth}px lățime.\nîți stă\nbine.`),
]

const PRODUCT = {
  horae: [
    T('WHERE\norg_id =\n$tenant', 'WHERE\norg_id =\n$tenant'),
    T('FIFO lots.\nfirst in,\nfirst eaten.', 'loturi FIFO.\nprimul intrat,\nprimul mâncat.'),
    T('a recipe\ninside a\nrecipe inside\na recipe', 'o rețetă\nîn rețetă\nîn rețetă'),
    T('🧁 x 120\ndue at\n16:00', '🧁 x 120\ngata la\n16:00'),
    T('4 clients.\n1 API.\n0 sleep.', '4 clienți.\n1 API.\n0 somn.'),
  ],
  alfred: [
    T('135 tools.\n0 guesses.', '135 de tool-uri.\n0 ghicit.'),
    T('yes, it\nreminds me\nto drink\nwater 💧', 'da, îmi\namintește\nsă beau\napă 💧'),
    T('AES-256\nbefore the\ndatabase\nsees it', 'AES-256\nînainte să\nvadă baza\nde date'),
    T('alfred,\nwhat’s for\ndinner?', 'alfred,\nce mâncăm\nazi?'),
  ],
  jobcheck: [
    T('verdict:\napply ✓', 'verdict:\naplic ✓'),
    T('on-site\nonly?\nskip.', 'doar\non-site?\ntrec.'),
    T('this job\nscored\n87 / 100', 'jobul ăsta\na luat\n87 / 100'),
  ],
  dobby: [
    T('Thursday\nlunch →\na colleague', 'prânzul\nde joi →\nun coleg'),
    T('Excel in.\nlunch out.', 'Excel intră.\nprânz iese.'),
    T('~250\nhungry\npeople', '~250\nde oameni\nflămânzi'),
    T('Dobby is\na free elf\n(and app)', 'Dobby e\nun elf liber\n(și o aplicație)'),
  ],
  ironpulse: [
    T('no signal\nin the gym?\nfine.', 'fără semnal\nîn sală?\nok.'),
    T('set 3 of 4\nrest 90s', 'seria 3 din 4\npauză 90s'),
    T('drop set.\nrest-pause.\npain.', 'drop set.\nrest-pause.\ndurere.'),
  ],
  exadel: [T('micro-\nfrontend,\nmacro\npatience', 'micro-\nfrontend,\nmacro\nrăbdare')],
  mtd: [T('five car\nbrands.\none frontend\nengineer.', 'cinci mărci\nauto.\nun singur\nfrontend.')],
  she: [T('tax season,\nbut make it\nAngular', 'sezon fiscal,\ndar în\nAngular')],
  be: [T('drag.\ndrop.\nPDF.', 'drag.\ndrop.\nPDF.')],
  platform: [T('ten brands.\none design\nsystem.', 'zece branduri.\nun design\nsystem.')],
}

const PHOTO = [
  T('yes, that’s\nreally me.\nsay hi 👋', 'da, chiar\neu sunt.\nsalută 👋'),
  T('sergiu@\ntigan.dev'),
  T('I smile\nlike this\nwhen tests\npass', 'zâmbesc așa\ncând trec\ntestele'),
  T('this shirt\nhas seen\nthings', 'cămașa asta\na văzut\nmulte'),
]

// shuffled bags so nothing repeats until all have been shown
const bags = new Map()
function draw(key, pool) {
  let b = bags.get(key)
  if (!b || !b.length) {
    b = pool.map((_, i) => i).sort(() => Math.random() - 0.5)
    bags.set(key, b)
  }
  const item = pool[b.pop()]
  return typeof item === 'function' ? item() : item
}

export function secretFor(el) {
  found++
  const pick = t => t[ro() ? 'ro' : 'en']
  if (el.closest('.about-photo')) return { text: pick(draw('photo', PHOTO)), dark: true }
  if (el.closest('.hero-who')) return { text: '👋', dark: true }
  const id = el.closest('[data-product]')?.dataset.product
    || el.closest('[id^="p-"]')?.id.replace(/^p-/, '').replace(/-h$/, '')
    || (location.pathname.match(/^\/work\/([^/]+)/) || [])[1]
  const isImg = el.tagName === 'IMG'
  // on a product, half the time say something about that product
  if (id && PRODUCT[id] && (isImg || Math.random() < 0.4) && Math.random() < 0.6) return { text: pick(draw('p:' + id, PRODUCT[id])), dark: isImg }
  return { text: pick(draw('generic', GENERIC)), dark: isImg }
}

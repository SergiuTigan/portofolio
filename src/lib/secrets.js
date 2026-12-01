// What is hidden behind the page. Only some elements have something behind
// them; the X-ray reveals it in place when the pointer passes over. Each one
// is fixed: the same element always hides the same note.
// [selector, English, Romanian] — first match wins, so specific ones first.
const T = (sel, en, ro) => ({ sel, en, ro })

const PRODUCT_SHOTS = {
  horae: ['Real app. Fake bakery.\nThe croissants are invented —\nthe FIFO maths is not.', 'Aplicație reală. Cofetărie inventată.\nCroissantele sunt fictive —\nmatematica FIFO nu.'],
  alfred: ['Alfred has read this page.\nHe approves.', 'Alfred a citit pagina asta.\nAprobă.'],
  jobcheck: ['Verdict on this portfolio:\nAPPLY ✓', 'Verdict pentru portofoliul ăsta:\nAPLICĂ ✓'],
  dobby: ['Named after a free elf.\nFeeds a whole office.', 'Numit după un elf liber.\nHrănește un birou întreg.'],
  ironpulse: ['Built between sets.\nLiterally.', 'Construit între serii.\nLa propriu.'],
}
const PRODUCT_NAMES = {
  horae: ['The Horae were the Greek goddesses\nof the seasons —\nand of the right time to bake.', 'Horele erau zeițele grecești\nale anotimpurilor —\nși ale momentului potrivit de copt.'],
  alfred: ['Yes, like Batman’s butler.\nNo, it does not drive.', 'Da, ca majordomul lui Batman.\nNu, nu conduce.'],
  jobcheck: ['It says no to bad jobs\nso I don’t have to.', 'Spune „nu” joburilor proaste\nca să nu trebuiască eu.'],
  dobby: ['Dobby is free.\nLunch is not.', 'Dobby e liber.\nPrânzul nu.'],
  ironpulse: ['Where pen and paper\nwent to retire.', 'Unde pixul și foaia\ns-au pensionat.'],
}
const CLIENTS = {
  exadel: ['Campaigns that remind people\nto stay compliant.\nI made them pleasant.', 'Campanii care le amintesc oamenilor\nsă fie conformi.\nEu le-am făcut plăcute.'],
  mtd: ['Five car brands.\nOne frontend engineer.\nZero recalls (from me).', 'Cinci mărci auto.\nUn singur frontend engineer.\nZero rechemări (de la mine).'],
  she: ['Tax reports.\nSomehow, fun.', 'Rapoarte fiscale.\nCumva, distractive.'],
  be: ['Drag. Drop. PDF.\nBankers loved it.', 'Drag. Drop. PDF.\nBancherilor le-a plăcut.'],
  platform: ['The NDA is longer\nthan this description.', 'NDA-ul e mai lung\ndecât descrierea asta.'],
}

const SECRETS = [
  T('.hero-who img', '👋', '👋'),
  T('.hero-who', 'Remote since 2020.\nSlippers since 2020.', 'Remote din 2020.\nPapuci din 2020.'),
  T('.hero-h', 'The habit started in 2017\nwith a to-do app\nnobody ever saw.', 'Obiceiul a început în 2017\ncu o aplicație de to-do\npe care n-a văzut-o nimeni.'),
  T('.hero-row .lead', 'Translation:\nI like owning the whole thing.', 'Traducere:\nîmi place să am totul în grijă.'),
  ...Object.entries(PRODUCT_SHOTS).flatMap(([id, [en, ro]]) => [
    T(`.stage-scene[data-product="${id}"] img`, en, ro),
    T(`#p-${id} .gallery img`, en, ro),
  ]),
  ...Object.entries(PRODUCT_NAMES).map(([id, [en, ro]]) => T(`#p-${id}-h`, en, ro)),
  T('#products-h', '…and fix at 7 a.m.\nwhen they break.', '…și le repar la 7 dimineața\ncând se strică.'),
  ...Object.entries(CLIENTS).map(([id, [en, ro]]) => T(`[data-case="${id}"] .cl-row, main[data-case="${id}"] .case-head h1`, en, ro)),
  T('#clients-h', 'Most of these I can’t name.\nAll of them shipped.', 'Pe majoritatea nu-i pot numi.\nToate au fost livrate.'),
  T('.earlier h3', 'Where I learned that\n“it works on my machine”\nis not a release process.', 'Unde am învățat că\n„merge pe mașina mea”\nnu e un proces de release.'),
  T('#about-h', 'How I work, honest version:\ncoffee, tests, coffee.', 'Cum lucrez, varianta sinceră:\ncafea, teste, cafea.'),
  T('.about-photo img', 'Cluj-Napoca.\nThe coffee is just\nout of frame.', 'Cluj-Napoca.\nCafeaua e chiar\nîn afara cadrului.'),
  T('.stack-line', 'Favourite tool on this list?\nThe delete key.', 'Unealta preferată de pe listă?\nTasta delete.'),
  T('#contact-h', 'Yes, a real human\nreads this form.', 'Da, un om adevărat\ncitește formularul ăsta.'),
  T('.ftr', 'You scrolled all the way down.\nThat’s commitment.\nsergiu@tigan.dev', 'Ai derulat până la capăt.\nAsta e implicare.\nsergiu@tigan.dev'),
]

// The element under `el` that hides something, and what it hides.
export function secretAt(el) {
  if (!(el instanceof Element)) return null
  const ro = document.documentElement.lang === 'ro'
  for (const s of SECRETS) {
    const anchor = el.closest(s.sel)
    if (anchor) return { anchor, text: ro ? s.ro : s.en }
  }
  return null
}

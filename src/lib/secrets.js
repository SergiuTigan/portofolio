// What is hidden behind the page. Only some elements have something behind
// them; the X-ray uncovers it in place. Every note is fixed to its element,
// every screenshot has its own, and on big elements the note hides at a
// random spot, so it has to be found. Found ones are counted (see XRay).

// One note per screenshot, keyed by "<product>/<file>" — about what is on that screen.
const SHOTS = {
  'dobby/user-01-dashboard-current-week': ['Monday: soup.\nTuesday: soup.\nWednesday: the\nsoup rebellion.', 'Luni: supă.\nMarți: supă.\nMiercuri: revolta\nsupei.'],
  'dobby/mobile-01-dashboard': ['Ordering lunch\nfrom a meeting\nyou should be\nlistening in.', 'Comanzi prânzul\ndintr-o ședință\nîn care ar trebui\nsă asculți.'],
  'dobby/user-08-select-meals-day': ['Salad: optional.\nLike every salad\nin history.', 'Salata: opțională.\nCa toate salatele\ndin istorie.'],
  'dobby/user-03-meal-transfers': ['Most used feature:\ngiving away\nThursday’s fish.', 'Cea mai folosită\nfuncție: dai peștele\nde joi altcuiva.'],
  'dobby/admin-01-overview': ['Admin panel.\nAlso known as\n“where is\nmy lunch”.', 'Panoul de admin.\nCunoscut și ca\n„unde e prânzul\nmeu”.'],
  'dobby/admin-02-statistics': ['The data is clear:\nwhen the special\nis schnitzel,\ndemocracy ends.', 'Datele sunt clare:\ncând specialitatea\ne șnițel, democrația\nse termină.'],
  'dobby/admin-06-upload': ['The caterer’s Excel\nhas merged cells.\nI have made peace\nwith it.', 'Excelul de la catering\nare celule unite.\nAm făcut pace\ncu asta.'],
  'dobby/admin-03-week-management': ['“Lock week”:\nthe most powerful\nbutton in\nthe building.', '„Închide săptămâna”:\ncel mai puternic\nbuton din clădire.'],
  'dobby/admin-04-guest-invites': ['Guests get lunch\nwithout an account.\nSign-up forms\nhate this trick.', 'Oaspeții primesc prânz\nfără cont.\nFormularele de\nînscriere urăsc asta.'],
  'dobby/admin-10-super-admin': ['View the app\nas anyone.\nWith great power\ncomes great soup.', 'Vezi aplicația\nca oricine.\nCu mare putere\nvine multă supă.'],
  'dobby/user-09-reviews': ['One star:\n“not like my\nmother’s”.\nFair.', 'O stea:\n„nu e ca\nla mama”.\nCorect.'],
  'dobby/user-10-tutorial': ['A six-step tutorial.\nRead in full by\nexactly one person:\nme.', 'Tutorial în șase pași.\nCitit complet de\nexact un om:\neu.'],
  'dobby/guest-01-invite': ['No account.\nNo password.\nNo “forgot password”.\nJust lunch.', 'Fără cont.\nFără parolă.\nFără „am uitat parola”.\nDoar prânz.'],
  'dobby/mobile-02-select-meals': ['Thumb-tested.\nFork-tested.', 'Testat cu degetul.\nTestat cu furculița.'],
  'dobby/mobile-04-available-meals': ['Free lunch exists.\nIt is on this screen.\nFirst come,\nfirst fed.', 'Prânzul gratis\nexistă. E pe ecranul\năsta. Cine apucă,\nmănâncă.'],
  'dobby/mobile-03-reviews': ['Food critics.\nAll 250 of them.', 'Critici culinari.\nToți cei 250.'],

  'jobcheck/05-jobboard-with-panel': ['90 / 100.\nThe missing ten:\n“we’re like\na family”.', '90 / 100.\nCele zece lipsă:\n„suntem ca\no familie”.'],
  'jobcheck/02-panel-verdict-detail': ['It quotes the job ad\nback to the job ad.\nRecruiters\nhate this.', 'Citează anunțul\nînapoi anunțului.\nRecruiterii\nurăsc asta.'],
  'jobcheck/01-panel-list': ['“To clarify” is\npolite for\n“the salary is\na mystery”.', '„De clarificat”\ne politicos pentru\n„salariul e\nun mister”.'],
  'jobcheck/03c-settings-engine': ['Bring your own\nAI key.\nOr use mine.\nI’m generous.', 'Vino cu cheia ta\nde AI.\nSau ia-o pe a mea.\nSunt generos.'],

  'horae/dashboard': ['Two orders today.\nIn bakery hours:\n3 a.m. to\n4 p.m.', 'Două comenzi azi.\nÎn ore de cofetărie:\nde la 3 dimineața\nla 4 după-amiaza.'],
  'horae/mobile-tasks': ['Designed for\nfingers covered\nin buttercream.', 'Gândit pentru\ndegete pline\nde cremă.'],
  'horae/tasks': ['FIFO:\nfirst in, first out.\nAlso how I\neat éclairs.', 'FIFO:\nprimul intrat,\nprimul ieșit.\nȘi cum mănânc eclere.'],
  'horae/recipe-detail': ['A recipe inside\na recipe inside\na recipe.\nInception, but sweet.', 'O rețetă în rețetă\nîn rețetă.\nInception,\ndar dulce.'],
  'horae/recipes': ['None of these\ncakes exist.\nI gained weight\nanyway.', 'Niciunul dintre\ntorturi nu există.\nAm pus kilograme\noricum.'],
  'horae/stock': ['Expiry dates,\ntracked to the day.\nMy fridge wishes\nit had this.', 'Termene de expirare,\nurmărite la zi.\nFrigiderul meu\nar vrea asta.'],
  'horae/orders': ['Every order has\na deadline.\nEvery deadline\nhas a cake.', 'Fiecare comandă\nare un termen.\nFiecare termen\nare un tort.'],
  'horae/orders-calendar': ['Wedding season\nturns this calendar\ninto a horror film.', 'Sezonul nunților\nface din calendarul\năsta un film\nde groază.'],
  'horae/production-calendar': ['Saturday:\n140 croissants.\nSunday:\nthe bakers sleep.', 'Sâmbătă:\n140 de croissante.\nDuminică:\ncofetarii dorm.'],
  'horae/stats': ['On-time rate\nis a KPI.\nA happy bride\nis the real one.', 'Livrarea la timp\ne un KPI.\nMireasa fericită\ne cel adevărat.'],
  'horae/transfers': ['“Cake in transit”:\nthe most stressful\nstatus in\nthe database.', '„Tort în tranzit”:\ncel mai stresant\nstatus din\nbaza de date.'],
  'horae/mobile-dashboard': ['The baker’s view:\n5 a.m., one free hand,\nzero patience.', 'Vederea cofetarului:\n5 dimineața,\no mână liberă,\nzero răbdare.'],
  'horae/mobile-orders': ['Orders on a phone.\nThe phone is\ncovered in flour.', 'Comenzi pe telefon.\nTelefonul e plin\nde făină.'],

  'alfred/web-chat': ['I log workouts\nby chatting.\nMy diary\nis jealous.', 'Îmi notez\nantrenamentele\nprin chat.\nJurnalul e gelos.'],
  'alfred/ios-workout-logging': ['Warm-ups don’t\ncount toward volume.\nMy ego\ndisagrees.', 'Încălzirea nu intră\nîn volum.\nEgoul meu\nnu e de acord.'],
  'alfred/web-home-dark': ['My whole life\non one screen.\nIt fit.\nThat’s the worrying part.', 'Toată viața mea\npe un ecran.\nA încăput.\nAsta mă îngrijorează.'],
  'alfred/web-jobs-pipeline': ['A CRM for\nmy own career.\nThe product\nis me.', 'Un CRM pentru\npropria carieră.\nProdusul\nsunt eu.'],
  'alfred/web-training': ['Push, pull, legs.\nLeg day has\nthe lowest adherence.\nThe data doesn’t lie.', 'Push, pull, legs.\nZiua de picioare are\ncea mai mică aderență.\nDatele nu mint.'],
  'alfred/ios-chat': ['I asked it about\nmy spending.\nIt answered.\nI regret asking.', 'L-am întrebat\nde cheltuieli.\nMi-a răspuns.\nRegret.'],
  'alfred/web-vault-today': ['Budget vs. reality,\nside by side.\nA horror genre\nof its own.', 'Buget vs. realitate,\nunul lângă altul.\nUn gen horror\nde sine stătător.'],
  'alfred/web-goals': ['Goals, reviewed\nweekly.\nMostly by moving them\nto next week.', 'Obiective, revizuite\nsăptămânal.\nMai ales mutate\nsăptămâna viitoare.'],
  'alfred/ios-today': ['Today’s plan,\nby my assistant.\nToday’s reality,\nby me.', 'Planul de azi,\nde la asistent.\nRealitatea de azi,\nde la mine.'],
  'alfred/web-nutrition': ['Targets, with\nthe reasoning behind them.\nMy cravings don’t\ndo reasoning.', 'Ținte, cu\nexplicația lor.\nPoftele mele\nnu citesc explicații.'],
  'alfred/web-learn-cards': ['Spaced repetition.\nNow I forget things\nscientifically.', 'Repetiție spațiată.\nAcum uit lucruri\nștiințific.'],
  'alfred/ios-vault': ['Encrypted with\nAES-256.\nThe balance is\nthe real secret.', 'Criptat AES-256.\nSoldul e\nadevăratul secret.'],
  'alfred/web-calendar': ['Workouts and meetings\nin one calendar.\nGuess which ones\nget cancelled.', 'Antrenamente și ședințe\nîn același calendar.\nGhici care\nse anulează.'],
  'alfred/web-home-light': ['Light mode exists.\nI tested it once.\nDuring the day.', 'Light mode există.\nL-am testat o dată.\nZiua.'],

  'ironpulse/ios-10-client-live-set-logging': ['“The machine is taken”\nis a real button.\nGym reality,\nmodelled.', '„Aparatul e ocupat”\ne un buton real.\nRealitatea din sală,\nmodelată.'],
  'ironpulse/ios-01-trainer-dashboard-signals': ['Clients ranked by\nwho skipped leg day.\nThere is\nno hiding.', 'Clienți ordonați\ndupă cine a sărit\npeste picioare.\nNu te ascunzi.'],
  'ironpulse/ios-06-trainer-exercise-evolution': ['Line goes up.\nTrainer happy.\nClient sore.', 'Linia urcă.\nAntrenorul fericit.\nClientul cu febră.'],
  'ironpulse/ios-09-client-home-session-running': ['Phone died\nmid-workout?\nIt picks up\nwhere you left off.', 'Ți-a murit telefonul\nîn antrenament?\nReia de unde\nai rămas.'],
  'ironpulse/ios-03-trainer-client-detail': ['Prescribed vs. done.\nThe gap between them\nis called\n“I was tired”.', 'Prescris vs. făcut.\nDiferența dintre ele\nse numește\n„eram obosit”.'],
  'ironpulse/ios-04-trainer-day-builder': ['Building\ntomorrow’s pain,\none set\nat a time.', 'Construiește\ndurerea de mâine,\no serie\npe rând.'],
  'ironpulse/ios-05-trainer-client-plateau-chart': ['Plateau detected.\nTranslation:\neat more,\nsleep more.', 'Platou detectat.\nTraducere:\nmănâncă mai mult,\ndormi mai mult.'],
  'ironpulse/ios-12-client-exercise-evolution': ['A progress chart:\nthe only gym selfie\nworth posting.', 'Graficul de progres:\nsingurul selfie\nde sală care merită\npostat.'],
  'ironpulse/ios-11-client-measurements': ['The tape measure\nfinally has\nan API.', 'Centimetrul\nare în sfârșit\nun API.'],
  'ironpulse/ios-13-client-attendance-calendar': ['Every empty day\nhas an excuse.\nThe app doesn’t\nstore those.', 'Fiecare zi goală\nare o scuză.\nAplicația nu\nle salvează.'],
  'ironpulse/ios-07-trainer-program-templates': ['Templates. Because\nevery client believes\ntheir program\nis unique.', 'Șabloane. Pentru că\nfiecare client crede\ncă programul lui\ne unic.'],
  'ironpulse/web-02-builder': ['Keyboard-first,\nbecause trainers hate\nthe mouse more\nthan burpees.', 'Keyboard-first,\npentru că antrenorii\nurăsc mouse-ul mai mult\ndecât burpees.'],
}

const PRODUCT_NAMES = {
  horae: ['Named after the Greek\ngoddesses of time.\nIronic, given\nmy deadlines.', 'Numit după zeițele\ngrecești ale timpului.\nIronic, având în vedere\ntermenele mele.'],
  alfred: ['Named after\nBatman’s butler.\nMine also knows\nall my secrets.\nEncrypted, though.', 'Numit după\nmajordomul lui Batman.\nȘi al meu îmi știe\ntoate secretele.\nCriptate, totuși.'],
  jobcheck: ['Reads job ads\nso you don’t have to.\nSanity,\nas a service.', 'Citește anunțuri\nca să nu trebuiască tu.\nSănătate mintală,\nca serviciu.'],
  dobby: ['Named after the elf.\nNo socks were harmed.', 'Numit după elf.\nNicio șosetă\nnu a fost rănită.'],
  ironpulse: ['Replaced a\ntrainer’s clipboard.\nThe clipboard has\nnot forgiven me.', 'A înlocuit clipboardul\nunui antrenor.\nClipboardul nu m-a\niertat.'],
}
const CLIENTS = {
  exadel: ['Built compliance\nsoftware.\nStill click “accept all”\non cookie banners.', 'Am construit software\nde conformitate.\nÎncă apăs „accept tot”\nla cookies.'],
  mtd: ['Five car brands.\nOne frontend engineer.\nMy own parking\nis still terrible.', 'Cinci mărci auto.\nUn singur frontend.\nParcarea mea\ne tot groaznică.'],
  she: ['Built tax software.\nMy own taxes?\nAccountant.', 'Am făcut software\nfiscal.\nTaxele mele?\nContabil.'],
  be: ['A PDF generator\nfor bankers.\nFinally, a PDF\nnobody complains about.', 'Un generator de PDF\npentru bancheri.\nÎn sfârșit, un PDF\nde care nu se plânge nimeni.'],
  platform: ['Can’t name the client.\nCan confirm\nit was fun.', 'Nu pot numi clientul.\nPot confirma\ncă a fost fain.'],
}

const T = (id, sel, en, ro) => ({ id, sel, en, ro })
const ELEMENTS = [
  T('hero-face', '.hero-who img', '👋', '👋'),
  T('hero-who', '.hero-who', 'Commute: 4 metres.\nTraffic: none.\nCoffee: unlimited.', 'Navetă: 4 metri.\nTrafic: zero.\nCafea: nelimitată.'),
  T('hero-h', '.hero-h', '“Habit” is generous.\nThe clinical term is\n“cannot stop\nbuilding things”.', '„Obicei” e generos.\nTermenul clinic e\n„nu se poate opri\ndin construit”.'),
  T('hero-lead', '.hero-row .lead', 'Also: DevOps,\nApp Store reviews\nand explaining invoices\nto my accountant.', 'Plus: DevOps,\nreview-uri App Store\nși explicat facturi\ncontabilului.'),
  ...Object.entries(PRODUCT_NAMES).map(([id, [en, ro]]) => T('name-' + id, `#p-${id}-h`, en, ro)),
  T('products-h', '#products-h', '“Run myself” means\nI am also the\non-call rotation.\nAll of it.', '„Le operez singur”\nînseamnă că sunt și\ntura de gardă.\nToată.'),
  ...Object.entries(CLIENTS).map(([id, [en, ro]]) => T('client-' + id, `[data-case="${id}"] .cl-row, main[data-case="${id}"] .case-head h1`, en, ro)),
  T('clients-h', '#clients-h', 'The NDAs on this page\nweigh more\nthan the code.', 'NDA-urile de pe pagina\nasta cântăresc\nmai mult decât codul.'),
  T('earlier', '.earlier h3', 'Before that: jQuery.\nWe don’t talk\nabout jQuery.', 'Înainte de asta: jQuery.\nNu vorbim\ndespre jQuery.'),
  T('about-h', '#about-h', 'Write it. Test it.\nRead it a week later.\nRewrite it.', 'Scrie-l. Testează-l.\nCitește-l peste o săptămână.\nRescrie-l.'),
  T('photo', '.about-photo img', 'The shirt pattern\nis a design system.\nConsistent tokens,\nall the way down.', 'Modelul cămășii\ne un design system.\nToken-uri consistente,\npână jos.'),
  T('stack', '.stack-line', 'Missing from this list:\nStack Overflow,\n2015 to 2022.', 'Lipsește de pe listă:\nStack Overflow,\n2015–2022.'),
  T('contact-h', '#contact-h', 'No CRM. No funnel.\nIt lands in my inbox\nand I actually\nread it.', 'Fără CRM. Fără pâlnie.\nAjunge în inboxul meu\nși chiar\nîl citesc.'),
  T('footer', '.ftr', 'You read all the way\nto the footer.\nRecruiters:\nthis is the sign.', 'Ai citit până\nla footer.\nRecruiteri:\nasta e semnul.'),
]

export const SECRET_TOTAL = Object.keys(SHOTS).length + ELEMENTS.length

// The element under `el` that hides something, and what it hides.
export function secretAt(el) {
  if (!(el instanceof Element)) return null
  const ro = document.documentElement.lang === 'ro'
  const img = el.tagName === 'IMG' ? el : el.closest('.frame, .g-btn')?.querySelector('img')
  const m = img?.getAttribute('src')?.match(/\/shots\/([^/]+)\/([^/.]+)\./)
  if (m && SHOTS[m[1] + '/' + m[2]]) {
    const [en, r] = SHOTS[m[1] + '/' + m[2]]
    return { id: 'shot:' + m[1] + '/' + m[2], anchor: img, text: ro ? r : en }
  }
  for (const s of ELEMENTS) {
    const anchor = el.closest(s.sel)
    if (anchor) return { id: s.id, anchor, text: ro ? s.ro : s.en }
  }
  return null
}

// Every secret on the page right now, with the element it hides behind.
export function allSecrets() {
  const ro = document.documentElement.lang === 'ro'
  const out = []
  for (const img of document.querySelectorAll('img[src*="/shots/"]')) {
    const m = img.getAttribute('src').match(/\/shots\/([^/]+)\/([^/.]+)\./)
    const k = m && m[1] + '/' + m[2]
    if (k && SHOTS[k] && (!img.checkVisibility || img.checkVisibility({ opacityProperty: true }))) out.push({ id: 'shot:' + k, anchor: img, text: SHOTS[k][ro ? 1 : 0] })
  }
  for (const s of ELEMENTS) for (const anchor of document.querySelectorAll(s.sel)) out.push({ id: s.id, anchor, text: ro ? s.ro : s.en })
  return out
}

// What every page needs about the work: who, when, one line. The long case
// study text lives in case-details.js and only loads with a case page.
const T = (en, ro) => ({ en, ro });

const CASES = [
  {
    "id": "platform",
    "client": "Platform Operator",
    "demo": "platform",
    "sector": {
      "en": "Regulated B2C · white-label platform",
      "ro": "B2C reglementat · platformă white-label"
    },
    "period": {
      "en": "Jun 2025 — present",
      "ro": "Iun 2025 — prezent"
    },
    "oneLiner": {
      "en": "Core Angular/NgRx frontend of a regulated consumer platform: lobby pages, gamification, payment flows and an automated pre-PR code review that cut review time by 80%.",
      "ro": "Frontendul principal Angular/NgRx al unei platforme de consum reglementate: pagini de lobby, gamificare, fluxuri de plată și un review automat înainte de PR care a redus timpul de review cu 80%."
    },
    "stack": [
      "Angular",
      "TypeScript",
      "NgRx (Store, Effects, Entity)",
      "RxJS",
      "Angular Material",
      "SCSS",
      "PWA",
      "i18n",
      "Jasmine/Karma",
      "Claude Code + GitHub CLI"
    ]
  },
  {
    "id": "exadel",
    "client": "Exadel — Compliance Cockpit",
    "demo": "exadel",
    "sector": {
      "en": "Regulatory compliance · enterprise",
      "ro": "Conformitate reglementară · enterprise"
    },
    "period": {
      "en": "Mar — Sep 2025",
      "ro": "Mar — Sep 2025"
    },
    "oneLiner": {
      "en": "The Campaigns module of a regulatory-compliance platform used across Europe — built as an Angular micro-frontend inside an Nx monorepo.",
      "ro": "Modulul de Campanii al unei platforme de conformitate folosită în toată Europa — construit ca micro-frontend Angular într-un monorepo Nx."
    },
    "stack": [
      "Angular 18",
      "NgRx",
      "RxJS",
      "Nx",
      "Module Federation",
      "Highcharts",
      "SCSS",
      "i18next",
      "NestJS",
      "Storybook"
    ]
  },
  {
    "id": "mtd",
    "client": "MTD Technology",
    "demo": "mtd",
    "sector": {
      "en": "Automotive · vehicle software updates",
      "ro": "Automotive · update-uri software pentru vehicule"
    },
    "period": {
      "en": "Mar 2024 — May 2025",
      "ro": "Mar 2024 — Mai 2025"
    },
    "oneLiner": {
      "en": "Sole frontend engineer on a mission-critical software-update management tool used across five Volkswagen Group marques.",
      "ro": "Singurul inginer frontend pe un tool critic de management al update-urilor software, folosit pentru cinci mărci din Volkswagen Group."
    },
    "stack": [
      "Angular",
      "TypeScript",
      "Ag-Grid",
      "ngx-datatable",
      "Angular Material",
      "Bootstrap"
    ]
  },
  {
    "id": "she",
    "client": "SHE Group",
    "demo": "she",
    "sector": {
      "en": "Financial · tax reporting",
      "ro": "Financiar · raportare fiscală"
    },
    "period": {
      "en": "May 2024 — Mar 2025",
      "ro": "Mai 2024 — Mar 2025"
    },
    "oneLiner": {
      "en": "Tax-report management across several frontend apps in one Nx monorepo, with reusable components feeding a code-generation tool.",
      "ro": "Management de rapoarte fiscale în mai multe aplicații frontend, într-un monorepo Nx, cu componente reutilizabile care alimentau un tool de generare de cod."
    },
    "stack": [
      "Angular",
      "Angular Material",
      "Nx",
      "SCSS",
      "TypeScript"
    ]
  },
  {
    "id": "be",
    "client": "Be | Shaping the Future",
    "demo": "be",
    "sector": {
      "en": "Banking · financial planning",
      "ro": "Bancar · planificare financiară"
    },
    "period": {
      "en": "Jun 2023 — Mar 2024",
      "ro": "Iun 2023 — Mar 2024"
    },
    "oneLiner": {
      "en": "Financial applications for a leading Romanian bank, including a planning tool and a drag-and-drop PDF report generator.",
      "ro": "Aplicații financiare pentru o bancă mare din România, printre care un tool de planificare și un generator de rapoarte PDF cu drag & drop."
    },
    "stack": [
      "Angular 17",
      "Angular Material",
      "Bootstrap 5",
      "TypeScript"
    ]
  },
  {
    "id": "dobby",
    "client": "Dobby",
    "own": true,
    "demo": null,
    "sector": {
      "en": "Workplace tool · weekly lunch ordering",
      "ro": "Unealtă de birou · comanda săptămânală de prânz"
    },
    "period": {
      "en": "Nov 2025 — present",
      "ro": "Nov 2025 — prezent"
    },
    "oneLiner": {
      "en": "The lunch app for a tech company’s offices: the caterer’s weekly Excel menu becomes a week employees pick from, admins lock and export it, and a meal you cannot eat goes to a colleague — about 250 people use it every day.",
      "ro": "Aplicația de prânz pentru birourile unei companii de tehnologie: meniul săptămânal în Excel al firmei de catering devine o săptămână din care angajații aleg, adminii o închid și o exportă, iar o masă pe care n-o poți mânca ajunge la un coleg — aproximativ 250 de oameni o folosesc zilnic."
    },
    "stack": [
      "Angular 20 (signals, standalone)",
      "Tailwind CSS",
      "ngx-translate",
      "Node.js + Express",
      "SQLite (WAL)",
      "Passport (Microsoft)",
      "ExcelJS / xlsx",
      "Nodemailer",
      "Swagger",
      "Docker + Nginx",
      "Azure DevOps",
      "Ansible",
      "Jest + Supertest",
      "Jasmine"
    ]
  },
  {
    "id": "horae",
    "client": "Horae",
    "own": true,
    "demo": "horae",
    "sector": {
      "en": "Own product · multi-tenant production platform",
      "ro": "Produs propriu · platformă multi-tenant de producție"
    },
    "period": "horae.ca",
    "oneLiner": {
      "en": "A multi-tenant production and inventory platform for confectionery businesses — recipes, production tasks, FIFO stock, orders, deliveries and multi-location transfers — one NestJS backend serving a Next.js web app plus native iOS and Android clients.",
      "ro": "O platformă multi-tenant de producție și inventar pentru cofetării — rețete, taskuri de producție, stoc FIFO, comenzi, livrări și transferuri între locații — un singur backend NestJS care servește o aplicație web Next.js plus clienți nativi iOS și Android."
    },
    "stack": [
      "Next.js 16 (App Router)",
      "React 19",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Socket.IO",
      "CASL",
      "SwiftUI (iOS 17+)",
      "Kotlin / Jetpack Compose",
      "pnpm + Turborepo",
      "Docker"
    ]
  },
  {
    "id": "alfred",
    "client": "Alfred",
    "own": true,
    "demo": "alfred",
    "sector": {
      "en": "Own product · personal AI assistant",
      "ro": "Produs propriu · asistent personal cu AI"
    },
    "period": {
      "en": "2025 — present",
      "ro": "2025 — prezent"
    },
    "oneLiner": {
      "en": "A private, single-user life assistant — workouts, nutrition, goals, budget, journal — with a Claude agent that reads the data, acts on it through tools and talks back when something drifts. Everything encrypted at rest, on my own server.",
      "ro": "Un asistent personal privat, single-user — antrenamente, nutriție, obiective, buget, jurnal — cu un agent Claude care citește datele, acționează prin tool-uri și intervine când ceva deviază. Totul criptat la repaus, pe serverul meu."
    },
    "stack": [
      "SwiftUI (iOS 17+)",
      "macOS (Catalyst-free)",
      "WidgetKit",
      "App Intents",
      "Node 20 + Express",
      "Prisma",
      "PostgreSQL",
      "AES-256-GCM",
      "Claude API (tool use)",
      "APNs",
      "node-cron",
      "Docker"
    ]
  },
  {
    "id": "jobcheck",
    "client": "Job Check",
    "own": true,
    "demo": null,
    "sector": {
      "en": "Own product · browser extension, part of Alfred",
      "ro": "Produs propriu · extensie de browser, parte din Alfred"
    },
    "period": {
      "en": "v3.3, daily use",
      "ro": "v3.3, folosită zilnic"
    },
    "oneLiner": {
      "en": "A browser extension that reads a job post where you find it and answers one question — apply, maybe, or skip — after checking hard constraints and researching the company. Every yes lands in Alfred’s job pipeline.",
      "ro": "O extensie de browser care citește un anunț de job acolo unde îl găsești și răspunde la o singură întrebare — aplic, poate, sau nu — după ce verifică constrângerile dure și cercetează compania. Fiecare „da” ajunge în pipeline-ul de joburi din Alfred."
    },
    "stack": [
      "Chrome Extension MV3",
      "Service worker queue",
      "Content script + side panel",
      "chrome.storage",
      "Anthropic / OpenAI / Gemini / OpenRouter",
      "Alfred API (Node, Claude with web search)"
    ]
  },
  {
    "id": "ironpulse",
    "client": "Iron Pulse",
    "own": true,
    "demo": null,
    "sector": {
      "en": "Own product · coaching platform for personal trainers",
      "ro": "Produs propriu · platformă de coaching pentru antrenori"
    },
    "period": {
      "en": "iOS on TestFlight",
      "ro": "iOS pe TestFlight"
    },
    "oneLiner": {
      "en": "A coaching platform that replaces the printed workout sheet: trainers prescribe and watch progress, clients log every set live in the gym — with or without signal.",
      "ro": "O platformă de coaching care înlocuiește foaia de antrenament tipărită: antrenorii prescriu și urmăresc progresul, clienții își loghează fiecare serie live în sală — cu sau fără semnal."
    },
    "stack": [
      "SwiftUI (iOS 17+)",
      "Local database + sync",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Next.js (trainer web)",
      "UUIDv7",
      "pnpm + Turborepo",
      "Docker"
    ]
  }
];

// Earlier roles, shown on the client timeline.
const EARLIER = [
  {
    "period": {
      "en": "Jun 2022 — Jun 2023",
      "ro": "Iun 2022 — Iun 2023"
    },
    "client": "Wirtek Romania",
    "note": {
      "en": "Led frontend development of a green-energy application in a 10-person team; integrated with backend via Azure DevOps and mentored junior developers.",
      "ro": "Am condus dezvoltarea frontend a unei aplicații de energie verde într-o echipă de 10; integrare cu backendul prin Azure DevOps și mentorat pentru juniori."
    }
  },
  {
    "period": {
      "en": "Nov 2021 — Nov 2022",
      "ro": "Noi 2021 — Noi 2022"
    },
    "client": "Fabrit Global",
    "note": {
      "en": "Built and maintained the frontend of a sports-arena booking platform (Angular 8/5), optimising performance across mobile and desktop.",
      "ro": "Am construit și întreținut frontendul unei platforme de rezervări pentru arene sportive (Angular 8/5), optimizând performanța pe mobil și desktop."
    }
  },
  {
    "period": {
      "en": "Mar 2020 — Nov 2021",
      "ro": "Mar 2020 — Noi 2021"
    },
    "client": "P4B Group",
    "note": {
      "en": "Led the frontend of an Angular 12 product with a PHP backend, coordinating two other frontend developers.",
      "ro": "Am condus frontendul unui produs Angular 12 cu backend PHP, coordonând alți doi dezvoltatori frontend."
    }
  },
  {
    "period": {
      "en": "Jan 2017 — Mar 2020",
      "ro": "Ian 2017 — Mar 2020"
    },
    "client": "msg systems Romania",
    "note": {
      "en": "Junior frontend developer on a medical/insurance application (Angular 8, SCSS, SAP Spartacus); led the migration to production Spartacus.",
      "ro": "Dezvoltator frontend junior pe o aplicație medicală/asigurări (Angular 8, SCSS, SAP Spartacus); am condus migrarea către versiunea de producție a Spartacus."
    }
  },
  {
    "period": {
      "en": "Nov 2015 — Dec 2016",
      "ro": "Noi 2015 — Dec 2016"
    },
    "client": {
      "en": "Draexlmaier Group — Germany",
      "ro": "Draexlmaier Group — Germania"
    },
    "note": {
      "en": "Backend developer intern: SAP ABAP training, front- and back-end features for a retail app on S/4HANA, SAPUI5 and Fiori.",
      "ro": "Intern backend: training SAP ABAP, funcționalități front- și back-end pentru o aplicație de retail pe S/4HANA, SAPUI5 și Fiori."
    }
  }
];

export { T, CASES, EARLIER };

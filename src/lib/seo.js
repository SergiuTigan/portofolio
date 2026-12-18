// Titles, descriptions and structured data for every route — one source for
// the prerendered HTML (scripts/prerender.mjs) and for client-side navigation.
import { CASES } from '../data.js'

export const SITE = 'https://sergiu.tigan.dev'
export const PERSON_NAME = 'Sergiu Țigan'

export const HOME = {
  title: 'Sergiu Țigan — Senior Angular & Frontend Engineer, remote contractor',
  description: 'Senior frontend engineer in Cluj-Napoca, Romania: 8+ years of Angular for automotive, banking and compliance teams, available for remote B2B contracts. Also builds and runs five products end to end.',
  image: SITE + '/og.png',
}

const clip = (s, n = 158) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:—–-]\s*$/, '') + '…'

export function metaFor(path) {
  if (/^\/privacy\/?$/.test(path)) return { title: 'Privacy — Sergiu Țigan', description: 'What sergiu.tigan.dev measures, why, with which tools, for how long, and how to say no.', image: HOME.image, url: SITE + '/privacy', path: '/privacy' }
  const m = path.match(/^\/work\/([\w-]+)\/?$/)
  const c = m && CASES.find(x => x.id === m[1])
  if (!c) return { ...HOME, url: SITE + '/', path: '/' }
  const kind = c.own ? 'product case study' : 'client case study'
  return {
    title: `${c.client} — ${kind} · Sergiu Țigan`,
    description: clip(c.oneLiner.en),
    image: `${SITE}/og/${c.id}.png`,
    url: `${SITE}/work/${c.id}`,
    path: `/work/${c.id}`,
    c,
  }
}

const person = {
  '@type': 'Person',
  '@id': SITE + '/#person',
  name: PERSON_NAME,
  alternateName: 'Sergiu-Marian Țigan',
  jobTitle: 'Senior Frontend Engineer',
  description: 'Senior Angular and frontend engineer, independent B2B contractor, who also builds and runs whole products.',
  url: SITE + '/',
  image: SITE + '/me.jpg',
  email: 'mailto:sergiu@tigan.dev',
  address: { '@type': 'PostalAddress', addressLocality: 'Cluj-Napoca', addressCountry: 'RO' },
  worksFor: { '@type': 'Organization', name: 'Next Level Tech SRL' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Politehnica University of Timișoara' },
  sameAs: ['https://github.com/SergiuTigan', 'https://linkedin.com/in/sergiu-tigan'],
  knowsAbout: ['Angular', 'TypeScript', 'NgRx', 'RxJS', 'Signals', 'Micro-frontends', 'Module Federation', 'Nx', 'Design systems', 'White-label platforms', 'React', 'Next.js', 'NestJS', 'PostgreSQL', 'SwiftUI', 'Jetpack Compose'],
}

const APP = {
  horae: ['BusinessApplication', 'Web, iOS, Android'],
  alfred: ['LifestyleApplication', 'iOS, macOS, Web'],
  jobcheck: ['BrowserApplication', 'Chrome'],
  dobby: ['BusinessApplication', 'Web'],
  ironpulse: ['HealthApplication', 'iOS, Web'],
}

export function jsonLdFor(meta) {
  const website = { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Sergiu Țigan', inLanguage: 'en', publisher: { '@id': SITE + '/#person' } }
  if (meta.path === '/privacy') {
    return { '@context': 'https://schema.org', '@graph': [person, website, { '@type': 'WebPage', '@id': meta.url, url: meta.url, name: meta.title, description: meta.description, isPartOf: { '@id': SITE + '/#website' } }] }
  }
  if (!meta.c) {
    return { '@context': 'https://schema.org', '@graph': [person, website, { '@type': 'ProfilePage', '@id': SITE + '/#page', url: SITE + '/', name: meta.title, about: { '@id': SITE + '/#person' }, mainEntity: { '@id': SITE + '/#person' }, isPartOf: { '@id': SITE + '/#website' } }] }
  }
  const c = meta.c
  const work = {
    '@type': c.own ? 'SoftwareApplication' : 'CreativeWork',
    '@id': meta.url + '#work',
    name: c.client,
    description: c.oneLiner.en,
    url: meta.url,
    image: meta.image,
    author: { '@id': SITE + '/#person' },
    keywords: (c.stack || []).join(', '),
    ...(c.own ? { applicationCategory: APP[c.id]?.[0] || 'BusinessApplication', operatingSystem: APP[c.id]?.[1] || 'Web' } : { genre: c.sector.en }),
  }
  const crumbs = { '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Sergiu Țigan', item: SITE + '/' },
    { '@type': 'ListItem', position: 2, name: c.client, item: meta.url },
  ] }
  return { '@context': 'https://schema.org', '@graph': [person, website, { '@type': 'WebPage', '@id': meta.url, url: meta.url, name: meta.title, description: meta.description, isPartOf: { '@id': SITE + '/#website' }, about: { '@id': meta.url + '#work' }, breadcrumb: { '@id': meta.url + '#crumbs' } }, work, { ...crumbs, '@id': meta.url + '#crumbs' }] }
}

export const ROUTES = ['/', ...CASES.map(c => '/work/' + c.id), '/privacy']

// After `vite build` and the SSR build of src/entry-server.jsx: write one
// static HTML file per route with its own content, title, description,
// canonical, social tags and JSON-LD; a 404 page; and the sitemap.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { render, metaFor, jsonLdFor, ROUTES, SITE } = await import(join(root, 'dist-ssr/entry-server.js'))
const template = await readFile(join(dist, 'index.html'), 'utf8')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

async function page(path, { status = 200 } = {}) {
  const m = metaFor(path)
  const html = await render(path)
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    status === 404 ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${m.url}" />`,
    `<meta property="og:type" content="${m.c ? 'article' : 'profile'}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${m.url}" />`,
    `<meta property="og:image" content="${m.image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(m.title)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${m.image}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLdFor(m)).replace(/</g, '\\u003c')}</script>`,
  ].map(l => '    ' + l).join('\n')
  return template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head)
    .replace('<!--app-->', () => html)
}

for (const path of ROUTES) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, await page(path))
}
await writeFile(join(dist, '404.html'), await page('/', { status: 404 }))

const today = new Date().toISOString().slice(0, 10)
const urls = ROUTES.map(p => {
  const m = metaFor(p)
  return `  <url>\n    <loc>${m.url}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${p === '/' ? '1.0' : p === '/privacy' ? '0.3' : m.c?.own ? '0.8' : '0.7'}</priority>\n    <image:image><image:loc>${m.image}</image:loc></image:image>\n  </url>`
}).join('\n')
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`)
await rm(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerendered ${ROUTES.length} routes + 404 + sitemap`)

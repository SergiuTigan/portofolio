// Prerender entry: renders one route to HTML at build time (scripts/prerender.mjs).
// prerender() waits for lazy parts (case pages, demos) so the HTML is complete.
import { prerender } from 'react-dom/static'
import App from './App.jsx'

// React.lazy always suspends the first time it renders, and a suspended part is
// streamed in later with inline <script> tags, which the Content-Security-Policy
// (script-src 'self') rightly blocks. Each pass resolves one more level of lazy
// parts (case page, then its demo); render until nothing is left pending.
export async function render(path) {
  for (let pass = 1; pass <= 4; pass++) {
    const { prelude } = await prerender(<App path={path} lang="en" />)
    const html = await new Response(prelude).text()
    if (!html.includes('<!--$?-->')) return html
  }
  throw new Error('prerender of ' + path + ' still has pending parts')
}
export { metaFor, jsonLdFor, ROUTES, SITE } from './lib/seo.js'

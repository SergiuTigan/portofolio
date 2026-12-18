// Prerender entry: renders one route to HTML at build time (scripts/prerender.mjs).
// prerender() waits for lazy parts (case pages, demos) so the HTML is complete.
import { prerender } from 'react-dom/static'
import App from './App.jsx'

export async function render(path) {
  const { prelude } = await prerender(<App path={path} lang="en" />)
  return await new Response(prelude).text()
}
export { metaFor, jsonLdFor, ROUTES, SITE } from './lib/seo.js'

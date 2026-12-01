// Prerender entry: renders one route to HTML at build time (scripts/prerender.mjs).
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export function render(path) {
  return renderToString(<App path={path} lang="en" />)
}
export { metaFor, jsonLdFor, ROUTES, SITE } from './lib/seo.js'

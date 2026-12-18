// Self-hosted server (replaces Vercel): serves the Vite build from dist/,
// runs the contact endpoint (api/contact.js, unchanged) and reproduces the
// rewrites/redirect/headers that vercel.json declared.
import http from 'node:http'
import { brotliCompressSync, gzipSync, constants as Z } from 'node:zlib'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import contact from '../api/contact.js'

const ROOT = new URL('../dist/', import.meta.url).pathname
const STARTED = Date.now()
const VERSION = process.env.SOURCE_COMMIT || process.env.APP_VERSION || 'dev'

// Same headers on every response. The CSP allows exactly what the page uses:
// its own files, Datadog RUM intake (EU) and Amplitude (EU).
const SECURITY = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self' https://browser-intake-datadoghq.eu https://*.browser-intake-datadoghq.eu https://api.eu.amplitude.com https://*.eu.amplitude.com",
    "worker-src 'self' blob:",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; '),
}

// one JSON line per request: easy to ship to Datadog Logs later, cheap now
const log = (req, status, ms) => {
  if (req.url === '/healthz') return
  console.log(JSON.stringify({ t: new Date().toISOString(), m: req.method, p: req.url.split('?')[0], s: status, ms, ua: (req.headers['user-agent'] || '').slice(0, 120), v: VERSION }))
}
const PORT = Number(process.env.PORT || 3000)
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.xml': 'application/xml',
}

async function fileAt(path) {
  const full = normalize(join(ROOT, path))
  if (!full.startsWith(ROOT)) return null
  try {
    const s = await stat(full)
    if (s.isFile()) return full
    if (s.isDirectory()) {
      const idx = join(full, 'index.html')
      if ((await stat(idx).catch(() => null))?.isFile()) return idx
    }
  } catch {}
  return null
}

// text responses are compressed once and kept in memory (the build never changes at runtime)
const COMPRESSIBLE = /\.(html|js|mjs|css|json|svg|txt|xml)$/
const packed = new Map()
function pack(file, body, enc) {
  const key = enc + ':' + file
  if (!packed.has(key)) packed.set(key, enc === 'br' ? brotliCompressSync(body, { params: { [Z.BROTLI_PARAM_QUALITY]: 11 } }) : gzipSync(body, { level: 9 }))
  return packed.get(key)
}

async function send(res, file, status = 200, req) {
  const headers = { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', Vary: 'Accept-Encoding', ...SECURITY }
  // the old standalone page under /bg-sezon15 has its own inline script and Google Fonts
  if (file.includes('/bg-sezon15/')) delete headers['Content-Security-Policy']
  if (file.includes('/assets/')) headers['Cache-Control'] = 'public, max-age=31536000, immutable'
  else if (/\.(webp|png|jpg|svg|pdf|woff2)$/.test(file)) headers['Cache-Control'] = 'public, max-age=604800'
  else if (file.endsWith('.html')) headers['Cache-Control'] = 'public, max-age=0, must-revalidate'
  let body = await readFile(file)
  const accept = req?.headers['accept-encoding'] || ''
  if (COMPRESSIBLE.test(file) && body.length > 1024) {
    const enc = /\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : null
    if (enc) { body = pack(file, body, enc); headers['Content-Encoding'] = enc }
  }
  headers['Content-Length'] = body.length
  res.writeHead(status, headers)
  res.end(body)
}

// Minimal Vercel-style req/res for the serverless handler.
function vercelRes(res) {
  res.status = code => { res.statusCode = code; return res }
  res.json = obj => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); return res }
  return res
}

http.createServer(async (req, res) => {
  const t0 = Date.now()
  res.on('finish', () => log(req, res.statusCode, Date.now() - t0))
  try {
    const url = new URL(req.url, 'http://local')
    const path = decodeURIComponent(url.pathname)

    if (path === '/healthz') {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      return res.end(JSON.stringify({ ok: true, version: VERSION, uptime_s: Math.round((Date.now() - STARTED) / 1000) }))
    }
    if (path === '/api/contact') {
      let raw = ''
      for await (const chunk of req) { raw += chunk; if (raw.length > 20000) break }
      try { req.body = raw ? JSON.parse(raw) : {} } catch { req.body = {} }
      return await contact(req, vercelRes(res))
    }
    if (path.startsWith('/api/')) { res.writeHead(404); return res.end() }
    if (path === '/bg-sezon15') { res.writeHead(307, { Location: '/bg-sezon15/' + url.search }); return res.end() }

    const file = await fileAt(path)
    if (file) return await send(res, file, 200, req)
    if (path.startsWith('/bg-sezon15/')) { res.writeHead(404); return res.end('Not found') }
    // every real page is prerendered to its own file; anything else is a real 404
    // (the 404 page still boots the app, which shows the home page)
    return await send(res, join(ROOT, '404.html'), 404, req)
  } catch (e) {
    console.error(e)
    if (!res.headersSent) res.writeHead(500)
    res.end()
  }
}).listen(PORT, '0.0.0.0', () => console.log(`portfolio on :${PORT}`))

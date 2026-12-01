// Self-hosted server (replaces Vercel): serves the Vite build from dist/,
// runs the contact endpoint (api/contact.js, unchanged) and reproduces the
// rewrites/redirect/headers that vercel.json declared.
import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import contact from '../api/contact.js'

const ROOT = new URL('../dist/', import.meta.url).pathname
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

async function send(res, file, status = 200) {
  const headers = { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' }
  if (file.includes('/assets/')) headers['Cache-Control'] = 'public, max-age=31536000, immutable'
  res.writeHead(status, headers)
  res.end(await readFile(file))
}

// Minimal Vercel-style req/res for the serverless handler.
function vercelRes(res) {
  res.status = code => { res.statusCode = code; return res }
  res.json = obj => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); return res }
  return res
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://local')
    const path = decodeURIComponent(url.pathname)

    if (path === '/api/contact') {
      let raw = ''
      for await (const chunk of req) { raw += chunk; if (raw.length > 20000) break }
      try { req.body = raw ? JSON.parse(raw) : {} } catch { req.body = {} }
      return await contact(req, vercelRes(res))
    }
    if (path.startsWith('/api/')) { res.writeHead(404); return res.end() }
    if (path === '/bg-sezon15') { res.writeHead(307, { Location: '/bg-sezon15/' + url.search }); return res.end() }

    const file = await fileAt(path)
    if (file) return await send(res, file)
    if (path.startsWith('/bg-sezon15/')) { res.writeHead(404); return res.end('Not found') }
    return await send(res, join(ROOT, 'index.html')) // SPA fallback
  } catch (e) {
    console.error(e)
    if (!res.headersSent) res.writeHead(500)
    res.end()
  }
}).listen(PORT, '0.0.0.0', () => console.log(`portfolio on :${PORT}`))

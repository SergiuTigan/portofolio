# sergiu.tigan.dev

Personal portfolio of Sergiu Țigan — senior frontend engineer who also builds and runs whole products.

The home page is organised around five products (Horae, Alfred, Job Check, Dobby,
Iron Pulse), each shown through real screenshots of the running apps filled with invented data,
followed by the client work, how I work, and a contact form.

- `src/products.js` — the product chapters (bilingual EN/RO)
- `src/data.js` — case studies behind `/work/:id`, plus earlier roles
- `src/shots.json` — generated screenshot manifest; images in `public/shots/<product>/`
- `scripts/shots.mjs` + `scripts/shots.config.json` — turn raw PNG captures into WebP and the manifest
  (`SHOTS_SRC=/path/to/raw node scripts/shots.mjs`)
- `src/Demo.jsx` — interactive mini-apps for the client case studies (NDA-safe, no screenshots)
- `src/styles.css` — the only stylesheet; tokens on `:root`, light + dark via `prefers-color-scheme`.
  The system: Geist + Geist Mono, three sizes (`--fs-display`, `--fs-title`, `--fs-body`), one accent. Keep it that way.
- `src/Logo.jsx` — the ST mark (Geist Bold S + Ț, the comma in the accent); `src/components/HeroMark.jsx` renders it as a three.js particle field
- `brand/` — the mark as SVG (tile/bare, light/dark), `render.mjs` → favicons, apple-touch-icon, `og.png`, 2048px exports
- `cv/resume.html` — the CV source (same mark, fonts and accent as the site); `brand/cv.mjs` → `public/Sergiu_Tigan_CV.pdf`
- `api/contact.js` — Vercel function behind the contact form (Resend; `RESEND_API_KEY` in env)

```bash
npm install
npm run dev      # Vite dev server
npm run build    # → dist/
```

Deploys through Coolify on every push to `main` (Dockerfile + `deploy/server.mjs`).

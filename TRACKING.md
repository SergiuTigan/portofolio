# Tracking plan

Two tools, two jobs:

| Tool | Job | Runs | Storage on device |
|---|---|---|---|
| Datadog RUM (EU) | speed, errors, Web Vitals, long tasks, resource timing; session replay after consent | always | none (in-memory session) |
| Amplitude (EU) | product analytics: funnels, retention, attribution | only after consent | anonymous device ID |

Consent: `localStorage['st.consent']` = `granted` / `denied`. Browsers sending Global
Privacy Control or Do Not Track are a "no" and are never asked. Withdraw on `/privacy`.
Code: `src/lib/analytics.js` (SDKs, consent), `src/lib/tracking.js` (delegated events),
`src/components/Consent.jsx`, `src/pages/Privacy.jsx`.

Every event goes to both tools (Datadog as an action). Names are "Object Verbed".

| Event | When | Properties |
|---|---|---|
| Page Viewed | every route, incl. client navigation | `path`, `page_type` (home/case/privacy), `lang` |
| Section Viewed | a section is 25% visible, once per page view | `section`, `path` |
| Page Scrolled | 25 / 50 / 75 / 100% of the page, once each | `depth`, `path` |
| CTA Clicked | hero "See the products" | `location`, `label` |
| Nav Clicked | header links | `label` (section id) |
| Product Card Clicked | the five cards after "Five products." | `label` (product id) |
| Case Study Opened | any link to `/work/:id` | `case`, `location`, `from` |
| Screenshot Opened | gallery image enlarged on a case page | `label` (file) |
| Demo Interacted | first touch on an interactive demo, per case | `case` |
| CV Downloaded | any CV download link | `location` |
| Email Clicked / Phone Clicked | mailto / tel links | `location` |
| Outbound Link Clicked | link to another site | `url`, `location` |
| Contact Form Started | first focus in the form | — |
| Contact Form Submitted | send finished | `engagement`, `result` (sent/error) |
| Language Changed | EN ↔ RO | `from`, `to` |

User property: `lang`. Amplitude also captures sessions and attribution (referrer, UTM).
Never tracked: form contents, names, emails, IP address (Amplitude `ipAddress: false`).

## Key questions this answers
- Do recruiters reach the products? Funnel: Page Viewed → Section Viewed `products` → Case Study Opened → CV Downloaded / Contact Form Submitted.
- Which product pulls people in? Case Study Opened by `case`.
- Where do people stop? Page Scrolled depth and Section Viewed drop-off.
- Is the site fast for real visitors? Datadog RUM: LCP / INP / CLS by device and country; long tasks; JS errors.

## Server
- `GET /healthz` → `{ ok, version, uptime_s }` for uptime checks (Datadog Synthetics or Coolify healthcheck).
- One JSON log line per request on stdout (`t, m, p, s, ms, ua, v`), ready for Datadog Logs.
- Security headers on every response, CSP allows only Datadog and Amplitude EU endpoints.

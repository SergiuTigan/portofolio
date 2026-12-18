// Analytics, by the book.
//
// Datadog RUM (performance, errors, Web Vitals, long tasks) runs for everyone
// with in-memory sessions: no cookie, no storage, nothing on the device, so it
// needs no consent. Session replay starts only after consent.
// Amplitude (product analytics: what people do) loads only after consent.
// Both SDKs are separate chunks, loaded after the page is idle.
//
// Keys come from build-time env (see .env.example); without them every call
// is a no-op, so dev and forks send nothing.
//
// Event names are Title Case "Object Verbed" (the Amplitude convention);
// the full list lives in TRACKING.md.

const env = import.meta.env
const DD = {
  applicationId: env.VITE_DD_APPLICATION_ID,
  clientToken: env.VITE_DD_CLIENT_TOKEN,
  site: env.VITE_DD_SITE || 'datadoghq.eu',
}
const AMP = { apiKey: env.VITE_AMPLITUDE_API_KEY, serverZone: env.VITE_AMPLITUDE_SERVER_ZONE || 'EU' }
const VERSION = env.VITE_APP_VERSION || 'dev'
const ENV = env.PROD ? 'prod' : 'dev'

const CONSENT_KEY = 'st.consent'
let dd = null
let amp = null
let ampLoading = null
const queue = []
let lastView = null

const isBrowser = typeof window !== 'undefined'
const dnt = () => isBrowser && (navigator.doNotTrack === '1' || window.globalPrivacyControl === true)

export function consent() {
  if (!isBrowser) return null
  try { return localStorage.getItem(CONSENT_KEY) } catch { return null }
}

export function setConsent(v) {
  try { localStorage.setItem(CONSENT_KEY, v) } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('consent-change', { detail: v }))
  if (v === 'granted') grant()
  else revoke()
}

// Global Privacy Control / Do Not Track count as a "no": never ask, never load Amplitude
export const needsAsking = () => isBrowser && !consent() && !dnt() && Boolean(AMP.apiKey || DD.applicationId)

async function startDatadog() {
  if (dd || !DD.applicationId || !DD.clientToken) return
  const { datadogRum } = await import('@datadog/browser-rum')
  datadogRum.init({
    applicationId: DD.applicationId,
    clientToken: DD.clientToken,
    site: DD.site,
    service: 'portfolio',
    env: ENV,
    version: VERSION,
    sessionSampleRate: 100,
    sessionReplaySampleRate: 100,
    startSessionReplayRecordingManually: true,
    sessionPersistence: 'memory',
    trackUserInteractions: true,
    trackResources: true,
    trackLongTasks: true,
    trackViewsManually: true,
    defaultPrivacyLevel: 'mask-user-input',
    allowedTracingUrls: [u => u.startsWith(window.location.origin + '/api/')],
  })
  dd = datadogRum
  if (lastView) dd.startView({ name: lastView })
  if (consent() === 'granted') dd.startSessionReplayRecording()
}

async function startAmplitude() {
  if (amp || !AMP.apiKey || consent() !== 'granted' || dnt()) return
  if (ampLoading) return ampLoading
  ampLoading = import('@amplitude/analytics-browser').then(a => {
    a.init(AMP.apiKey, {
      serverZone: AMP.serverZone,
      appVersion: VERSION,
      autocapture: { attribution: true, pageViews: false, sessions: true, formInteractions: false, fileDownloads: false, elementInteractions: false },
      trackingOptions: { ipAddress: false },
    })
    amp = a
    queue.splice(0).forEach(([n, p]) => amp.track(n, p))
  })
  return ampLoading
}

function grant() {
  startAmplitude()
  dd?.startSessionReplayRecording()
}

function revoke() {
  dd?.stopSessionReplayRecording()
  if (amp) { amp.setOptOut(true); amp.reset() }
  queue.length = 0
}

// called once on the client, after hydration and an idle moment
export function initAnalytics() {
  if (!isBrowser) return
  const go = () => { startDatadog(); startAmplitude() }
  if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 3000 })
  else setTimeout(go, 1500)
}

const clean = p => Object.fromEntries(Object.entries(p || {}).filter(([, v]) => v !== undefined))

export function track(name, props) {
  if (!isBrowser) return
  const p = clean(props)
  dd?.addAction(name, p)
  if (amp) amp.track(name, p)
  else if (consent() === 'granted' && AMP.apiKey) { queue.push([name, p]); startAmplitude() }
}

export function page(path, props) {
  if (!isBrowser) return
  const name = path.startsWith('/work/') ? '/work/:id' : path
  lastView = name
  dd?.startView({ name })
  track('Page Viewed', { path, page_type: name === '/' ? 'home' : name === '/work/:id' ? 'case' : name.slice(1), ...props })
}

export function setUserProps(props) {
  dd?.setGlobalContextProperty('lang', props.lang)
  if (amp) {
    import('@amplitude/analytics-browser').then(a => {
      const id = new a.Identify()
      Object.entries(props).forEach(([k, v]) => id.set(k, v))
      a.identify(id)
    })
  }
}

// errors we catch ourselves (the contact form, for instance)
export function reportError(err, context) {
  dd?.addError(err, context)
}

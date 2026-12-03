import {
  browserGpcEnabled,
  readAnalyticsConsent,
  type AnalyticsConsentChoice,
} from "./analytics-consent"

type GoogleWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
const ADS_DENIED = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" } as const
const scriptId = "whaleleap-google-analytics"
const configuredId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const measurementId = configuredId && /^G-[A-Z0-9]+$/.test(configuredId) ? configuredId : undefined
let defaultQueued = false
let lastChoice: AnalyticsConsentChoice = null
let active = false
let initialized = false
let authorizedUntil = 0
let lastPage: string | undefined

function consentState(choice: "granted" | "denied") {
  return { ...ADS_DENIED, analytics_storage: choice }
}

export function initializeGoogleConsent() {
  if (!measurementId || defaultQueued) return
  const w = window as GoogleWindow
  w.dataLayer = w.dataLayer || []
  w.gtag = w.gtag || function gtag() {
    // Google processes the native arguments object, not a rest-parameter array.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer?.push(arguments)
  }
  w.gtag("consent", "default", consentState("denied"))
  defaultQueued = true
}

function safePageLocation() {
  const path = window.location.pathname
  return window.location.origin + (/^\/[a-zA-Z0-9/_-]*$/.test(path) ? path : "/")
}

function safeExternalReferrer() {
  try {
    const referrer = new URL(document.referrer)
    return /^https?:$/.test(referrer.protocol) ? referrer.origin + "/" : ""
  } catch {
    return ""
  }
}

function clearGoogleCookies() {
  for (const raw of document.cookie.split(";")) {
    const name = raw.trim().split("=")[0]
    if (name !== "_ga" && !name.startsWith("_ga_")) continue
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${window.location.hostname}; SameSite=Lax`
  }
}

export function applyGoogleConsent(choice: Exclude<AnalyticsConsentChoice, null>, until: number) {
  if (!measurementId) return
  initializeGoogleConsent()
  const w = window as GoogleWindow
  active = choice === "granted"
  authorizedUntil = active ? until : 0
  if (lastChoice === choice) return
  lastChoice = choice
  ;(w as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = !active
  w.gtag?.("consent", "update", consentState(choice))

  if (!active) {
    clearGoogleCookies()
    return
  }
  if (initialized) return
  initialized = true
  w.gtag?.("js", new Date())
  w.gtag?.("config", measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: safePageLocation(),
    page_referrer: safeExternalReferrer(),
  })
  if (!document.getElementById(scriptId)) {
    const script = document.createElement("script")
    script.id = scriptId
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
    document.head.appendChild(script)
  }
}

export function isGoogleAnalyticsAllowed() {
  return active && Date.now() < authorizedUntil && !browserGpcEnabled() && readAnalyticsConsent() !== "denied"
}

function send(event: string, parameters: Record<string, string>) {
  const w = window as GoogleWindow
  w.gtag?.("event", event, { send_to: measurementId, ...parameters })
}

export function recordAnalyticsPageView() {
  if (!isGoogleAnalyticsAllowed()) return
  const page_location = safePageLocation()
  if (page_location === lastPage) return
  send("page_view", { page_location, page_referrer: lastPage ?? safeExternalReferrer() })
  lastPage = page_location
}

// The public emitters accept only controlled values, never form fields or URL parameters.
export function trackAnalyticsContact(method: "email" | "whatsapp" | "wechat") {
  if (isGoogleAnalyticsAllowed()) send("contact_click", { method, page_location: safePageLocation(), page_referrer: "" })
}

export function trackAnalyticsCta(location: string) {
  if (!isGoogleAnalyticsAllowed()) return
  const safeLocation = /^[a-z][a-z0-9:_-]{0,140}$/.test(location) ? location : "other"
  send("cta_click", { location: safeLocation, page_location: safePageLocation(), page_referrer: "" })
}

const acceptedLeads = new Set<string>()
export function trackAcceptedLead(submissionId: string) {
  if (!isGoogleAnalyticsAllowed() || !submissionId || acceptedLeads.has(submissionId)) return
  acceptedLeads.add(submissionId)
  send("generate_lead", { lead_source: "diagnosis_form", page_location: safePageLocation(), page_referrer: "" })
}

export function googleAnalyticsConfigured() {
  return Boolean(measurementId)
}

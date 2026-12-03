export const ANALYTICS_CONSENT_STORAGE_KEY = "whaleleap_analytics_consent_v2"
export const LEGACY_ANALYTICS_CONSENT_KEY = "whaleleap_analytics_consent_v1"
export const ANALYTICS_POLICY_VERSION = "2026-12-03"
const ACCEPTANCE_TTL = 180 * 24 * 60 * 60 * 1000
export const ANALYTICS_CONSENT_CHANGED_EVENT = "whaleleap:analytics-consent-changed"
export const ANALYTICS_CONSENT_EVENT = "whaleleap:open-consent-settings"

export type AnalyticsConsentChoice = "granted" | "denied" | null
export type AnalyticsRegionPolicy = "granted" | "denied" | "unknown"

type ReadStorageLike = Pick<Storage, "getItem">
type WriteStorageLike = Pick<Storage, "setItem">

export function readAnalyticsOptInExpiry() {
  try {
    const record = JSON.parse(window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY) ?? "null")
    return record?.choice === "granted" && record.version === ANALYTICS_POLICY_VERSION &&
      typeof record.expiresAt === "number" ? record.expiresAt : 0
  } catch {
    return 0
  }
}

export function readAnalyticsConsent(storage?: ReadStorageLike, now = Date.now()): AnalyticsConsentChoice {
  try {
    const target = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined)
    function read(key: string) {
      try {
        return JSON.parse(target?.getItem(key) ?? "null") as { choice?: unknown; version?: string; expiresAt?: number } | null
      } catch {
        return null
      }
    }
    const legacy = read(LEGACY_ANALYTICS_CONSENT_KEY)
    const current = read(ANALYTICS_CONSENT_STORAGE_KEY)
    // Refusals survive prior deployments, expiration and policy changes.
    if (legacy?.choice === "denied" || current?.choice === "denied") return "denied"
    if (current?.choice === "granted" && current.version === ANALYTICS_POLICY_VERSION) {
      return typeof current.expiresAt === "number" && current.expiresAt > now ? "granted" : null
    }
    return null
  } catch {
    return null
  }
}

export function storeAnalyticsConsent(choice: Exclude<AnalyticsConsentChoice, null>, storage?: WriteStorageLike, now = Date.now()) {
  const updatedAt = new Date(now).toISOString()
  const write = (key: string, value: object) => {
    try {
      const target = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined)
      target?.setItem(key, JSON.stringify(value))
    } catch {
      // The current tab still applies the in-memory choice.
    }
  }
  // A previously deployed reader must still see a refusal after a rollback.
  write(LEGACY_ANALYTICS_CONSENT_KEY, { choice, updatedAt })
  write(ANALYTICS_CONSENT_STORAGE_KEY, {
    choice,
    version: ANALYTICS_POLICY_VERSION,
    updatedAt,
    expiresAt: choice === "granted" ? now + ACCEPTANCE_TTL : null,
  })
}

export function resolveAnalyticsConsent(policy: AnalyticsRegionPolicy, choice: AnalyticsConsentChoice, gpc: boolean) {
  if (gpc || choice === "denied") return "denied"
  return choice === "granted" || policy === "granted" ? "granted" : "denied"
}

export function browserGpcEnabled() {
  return typeof navigator !== "undefined" && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
}

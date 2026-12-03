"use client"

import { useEffect } from "react"

import { ANALYTICS_CONSENT_CHANGED_EVENT } from "@/lib/analytics-consent"
import { isGoogleAnalyticsAllowed, trackAnalyticsContact, trackAnalyticsCta } from "@/lib/google-analytics-client"
import {
  CTA_SOURCE_STORAGE_KEY,
  clearAttribution,
  createAttributionTouch,
  deriveCtaSource,
  persistAttribution,
} from "@/lib/lead-attribution"

export function AttributionTracker() {
  useEffect(() => {
    const syncAttribution = () => {
      try {
        if (isGoogleAnalyticsAllowed()) {
          persistAttribution(createAttributionTouch(window.location.href, document.referrer), window.localStorage, window.sessionStorage)
        } else {
          clearAttribution(window.localStorage, window.sessionStorage)
        }
      } catch {
        // Attribution must never affect navigation or form availability.
      }
    }

    const captureCta = (event: MouseEvent) => {
      try {
        if (!isGoogleAnalyticsAllowed()) return
        const target = event.target instanceof Element ? event.target.closest("a") : null
        const href = target?.getAttribute("href")
        if (!href) return
        if (href.startsWith("mailto:")) {
          trackAnalyticsContact("email")
          return
        }
        if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) {
          trackAnalyticsContact("whatsapp")
          return
        }
        const destination = new URL(href, window.location.href)
        const isDiagnosis = /^\/(?:en\/)?diagnosis\/?$/.test(destination.pathname)
        const isHomeForm = destination.pathname === "/" && destination.hash === "#store-check"
        if (destination.origin !== window.location.origin || (!isDiagnosis && !isHomeForm)) return
        const location = deriveCtaSource(window.location.pathname)
        window.sessionStorage.setItem(CTA_SOURCE_STORAGE_KEY, location)
        trackAnalyticsCta(location)
      } catch {
        // CTA attribution is optional and must not block the click.
      }
    }

    syncAttribution()
    window.addEventListener(ANALYTICS_CONSENT_CHANGED_EVENT, syncAttribution)
    document.addEventListener("click", captureCta, true)
    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_CHANGED_EVENT, syncAttribution)
      document.removeEventListener("click", captureCta, true)
    }
  }, [])

  return null
}

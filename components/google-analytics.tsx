"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import {
  ANALYTICS_CONSENT_CHANGED_EVENT,
  ANALYTICS_CONSENT_EVENT,
  ANALYTICS_CONSENT_STORAGE_KEY,
  LEGACY_ANALYTICS_CONSENT_KEY,
  browserGpcEnabled,
  readAnalyticsConsent,
  readAnalyticsOptInExpiry,
  resolveAnalyticsConsent,
  storeAnalyticsConsent,
  type AnalyticsConsentChoice,
  type AnalyticsRegionPolicy,
} from "@/lib/analytics-consent"
import { applyGoogleConsent, googleAnalyticsConfigured, initializeGoogleConsent, recordAnalyticsPageView } from "@/lib/google-analytics-client"

type Language = "zh" | "en"

const POLICY_TTL = 5 * 60_000
const POLICY_REFRESH_LEAD = 5000

const copy = {
  zh: {
    label: "网站分析设置",
    title: "帮助我们了解网站表现",
    description: "此设置只控制 Google Analytics。需要事前同意的地区会先征求你的选择，你也可以随时关闭。Vercel Analytics 独立统计访问，不受此开关控制。",
    accept: "开启 Google Analytics",
    reject: "关闭 Google Analytics",
    unavailable: "当前无法启用 Google Analytics，你仍可保存关闭选择。",
    gpc: "浏览器已开启全局隐私控制（GPC），Google Analytics 保持关闭。",
    close: "关闭设置",
    privacy: "查看隐私政策",
  },
  en: {
    label: "Website analytics settings",
    title: "Help us understand website performance",
    description: "This setting controls Google Analytics only. When your region requires prior consent, we ask before enabling it. You can turn it off at any time. Vercel Analytics measures visits separately and is not controlled by this setting.",
    accept: "Enable Google Analytics",
    reject: "Disable Google Analytics",
    unavailable: "Google Analytics is unavailable. You can still save your opt-out preference.",
    gpc: "Global Privacy Control (GPC) is on in your browser, so Google Analytics stays off.",
    close: "Close settings",
    privacy: "View privacy policy",
  },
} satisfies Record<Language, Record<string, string>>

export function GoogleAnalytics({ language }: { language: Language }) {
  const pathname = usePathname()
  const configured = googleAnalyticsConfigured()
  const region = useRef<{ value: AnalyticsRegionPolicy; until: number; gpc: boolean }>({ value: "unknown", until: 0, gpc: false })
  const inMemoryChoice = useRef<AnalyticsConsentChoice>(null)
  const syncChoice = useRef<() => void>(() => {})
  const [state, setState] = useState({ ready: false, prompt: false, gpc: false })
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    initializeGoogleConsent()
    let alive = true
    let pending = false
    let timer: number | undefined
    const stop = new AbortController()

    function sync(ready: boolean) {
      const gpc = browserGpcEnabled() || region.current.gpc
      const choice = inMemoryChoice.current ?? readAnalyticsConsent()
      const policy = region.current.until > Date.now() ? region.current.value : "unknown"
      const effective = ready ? resolveAnalyticsConsent(policy, choice, gpc) : "denied"
      const storedExpiry = choice === "granted" ? readAnalyticsOptInExpiry() : 0
      const expiresAt = inMemoryChoice.current === "granted"
        ? Number.POSITIVE_INFINITY
        : Math.max(storedExpiry, policy === "granted" ? region.current.until : 0)
      applyGoogleConsent(effective, expiresAt)
      window.dispatchEvent(new Event(ANALYTICS_CONSENT_CHANGED_EVENT))
      recordAnalyticsPageView()
      setState({ ready, prompt: policy !== "granted" && choice === null, gpc })
    }

    async function refreshPolicy() {
      if (pending) return
      pending = true
      let value: AnalyticsRegionPolicy = "unknown"
      let gpc = false
      try {
        const response = await fetch("/api/analytics-policy", {
          cache: "no-store",
          signal: AbortSignal.any([stop.signal, AbortSignal.timeout(2500)]),
        })
        if (response.ok || response.status === 403) {
          const result = await response.json()
          if (response.ok && (result?.policy === "granted" || result?.policy === "denied")) value = result.policy
          if (response.status === 403 && result?.policy === "denied") {
            value = "denied"
            gpc = true
          }
        }
      } catch {
        // The restrictive policy applies whenever geography is unavailable.
      }
      if (!alive) return
      pending = false
      region.current = { value, until: Date.now() + POLICY_TTL, gpc }
      sync(true)
      timer = window.setTimeout(refreshPolicy, POLICY_TTL - POLICY_REFRESH_LEAD)
    }

    function revalidate() {
      if (region.current.until > Date.now()) {
        sync(true)
        return
      }
      if (timer !== undefined) window.clearTimeout(timer)
      sync(false)
      void refreshPolicy()
    }

    syncChoice.current = () => sync(region.current.until > Date.now())
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== ANALYTICS_CONSENT_STORAGE_KEY && event.key !== LEGACY_ANALYTICS_CONSENT_KEY) return
      inMemoryChoice.current = null
      revalidate()
    }
    const openSettings = () => setIsOpen(true)
    const onVisible = () => { if (document.visibilityState === "visible") revalidate() }

    sync(false)
    void refreshPolicy()
    window.addEventListener(ANALYTICS_CONSENT_EVENT, openSettings)
    window.addEventListener("storage", onStorage)
    window.addEventListener("pageshow", onVisible)
    document.addEventListener("visibilitychange", onVisible)
    return () => {
      alive = false
      stop.abort()
      if (timer !== undefined) window.clearTimeout(timer)
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, openSettings)
      window.removeEventListener("storage", onStorage)
      window.removeEventListener("pageshow", onVisible)
      document.removeEventListener("visibilitychange", onVisible)
    }
  }, [])

  useEffect(() => {
    recordAnalyticsPageView()
  }, [pathname])

  if (!isOpen && !(configured && state.ready && state.prompt && !state.gpc)) return null

  const text = copy[language]
  const privacyPath = language === "zh" ? "/privacy" : "/en/privacy"
  const choose = (nextChoice: Exclude<AnalyticsConsentChoice, null>) => {
    if (nextChoice === "granted" && (!configured || browserGpcEnabled() || region.current.gpc)) return
    storeAnalyticsConsent(nextChoice)
    inMemoryChoice.current = readAnalyticsConsent() === nextChoice ? null : nextChoice
    syncChoice.current()
    setIsOpen(false)
  }

  return (
    <section aria-label={text.label} className="fixed inset-x-4 bottom-4 z-[120] mx-auto max-w-[980px] rounded-lg border border-white/15 bg-[#080b09]/[0.97] p-5 text-white shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:inset-x-6 sm:p-6" role="dialog">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold">{text.title}</h2>
          <p className="mt-2 text-base leading-relaxed text-white/70">
            {text.description}{" "}
            <a className="underline decoration-white/35 underline-offset-4 hover:text-primary focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60" href={privacyPath}>{text.privacy}</a>
          </p>
          {!configured && <p className="mt-2 text-sm text-white/80">{text.unavailable}</p>}
          {state.gpc && <p className="mt-2 text-sm text-white/80">{text.gpc}</p>}
        </div>
        <div className="flex shrink-0 flex-col-reverse gap-3 sm:flex-row">
          <button className="min-h-12 rounded-full border border-white/20 px-5 text-base font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70" onClick={() => choose("denied")} type="button">{text.reject}</button>
          {configured && !state.gpc && <button className="min-h-12 rounded-full bg-primary px-5 text-base font-semibold text-primary-foreground transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70" onClick={() => choose("granted")} type="button">{text.accept}</button>}
          {isOpen && <button className="min-h-12 px-3 text-sm underline underline-offset-4" onClick={() => setIsOpen(false)} type="button">{text.close}</button>}
        </div>
      </div>
    </section>
  )
}

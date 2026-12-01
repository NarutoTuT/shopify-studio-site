"use client"

import { useEffect, useRef } from "react"

import { useLanguage } from "@/components/language-provider"
import { initHeroOcean } from "@/components/hero-ocean"
import "./hero-section.css"

const copy = {
  zh: {
    proofPoints: ["Shopify Theme Development", "Conversion Optimization", "Tracking Setup"],
    eyebrow: "面向做 Shopify 独立站的 DTC 品牌",
    title: "帮 DTC 品牌把 Shopify 独立站做成能卖货的店",
    subtitle: "Shopify 建站、主题定制、转化优化与数据追踪，项目不转包，6 年前端经验",
    description: "",
    primaryCta: "免费店铺检查",
    secondaryCta: "查看案例",
    ctaBenefit: "先免费沟通店铺现状与需求，再根据项目情况确认是否需要书面诊断或进一步实施。",
    socialProof: { label: "已服务品牌", brands: ["Terrawulf", "SilkGear"], text: "服务过电摩、服饰等品类的跨境品牌" },
  },
  en: {
    proofPoints: ["Shopify Theme Development", "Conversion Optimization", "Tracking Setup"],
    eyebrow: "For DTC brands selling globally",
    title: "Shopify Growth Engineering Studio",
    subtitle: "Helping global ecommerce brands build faster, more stable, and higher-converting Shopify stores.",
    description: "From Shopify Development Services and custom themes to conversion optimization and tracking setup, WhaleLeap helps brands turn traffic into orders.",
    primaryCta: "Free Shopify Store Review",
    secondaryCta: "Explore Our Services",
    ctaBenefit: "Start with a free consultation, then confirm whether a written diagnosis or further implementation is appropriate.",
    socialProof: { label: "Brands served", brands: ["Terrawulf", "SilkGear"], text: "Worked with cross-border brands across e-mobility, apparel, and related categories" },
  },
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const { language, localizedPath } = useLanguage()
  const text = copy[language]

  useEffect(() => {
    if (!sectionRef.current) return
    return initHeroOcean(sectionRef.current)
  }, [])

  return (
    <section ref={sectionRef} data-wlx-oh data-bg="ocean" className="home-ocean relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
      <canvas className="wlx-oh__ocean pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden="true" />
      <div className="wlx-oh__horizon pointer-events-none absolute z-[1]" aria-hidden="true" />
      <div className="wlx-oh__dust pointer-events-none absolute inset-0 z-[2]" aria-hidden="true" />
      <div className="wlx-oh__cursor pointer-events-none absolute z-[2]" aria-hidden="true" />
      <div className="wlx-oh__shade pointer-events-none absolute inset-0 z-[3]" aria-hidden="true" />

      <div ref={contentRef} className="home-ocean__content relative z-10 pointer-events-none w-full max-w-[95%] lg:max-w-6xl px-6 md:px-10 pb-12 md:pb-16 pt-32 text-center mx-auto">
        <p className="hero-animate mb-5 inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          {text.eyebrow}
        </p>

        <h1 className="hero-animate text-[clamp(2.5rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-normal mb-6 md:mb-8 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-primary to-foreground bg-[length:200%_100%] animate-shimmer mx-auto">
          {text.title}
        </h1>

        <p className="hero-animate text-foreground/90 text-[clamp(1rem,1.8vw,1.35rem)] font-semibold tracking-normal leading-[1.5] mb-6 md:mb-8">
          {text.subtitle}
        </p>

        {text.description && (
          <p className="hero-animate text-muted-foreground text-base md:text-lg font-normal leading-[1.6] mb-8 md:mb-12 max-w-3xl mx-auto">
            {text.description}
          </p>
        )}

        <div className="hero-animate flex flex-wrap gap-5 font-medium justify-center">
          <a href={language === "zh" ? "#store-check" : localizedPath("/diagnosis")} data-magnetic className="pointer-events-auto bg-primary text-primary-foreground px-8 py-4 md:px-10 md:py-5 text-base rounded-full cursor-pointer hover:brightness-110 transition-all duration-300 active:scale-[0.97] shadow-[0_0_20px_rgba(119,252,117,0.3)]">
            {text.primaryCta}
          </a>
          <a href={language === "zh" ? "/case-studies" : "#services"} className="pointer-events-auto border border-foreground/20 text-foreground px-8 py-4 md:px-10 md:py-5 text-base rounded-full cursor-pointer hover:bg-foreground/5 transition-all duration-300 active:scale-[0.97] backdrop-blur-sm">
            {text.secondaryCta}
          </a>
        </div>

        <p className="hero-animate mt-6 md:mt-7 max-w-3xl mx-auto text-base leading-[1.7] text-muted-foreground/85">
          {text.ctaBenefit}
        </p>

        <div className="hero-animate mt-8 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground/75">
            <span className="uppercase tracking-[0.08em] text-muted-foreground/45">{text.socialProof.label}</span>
            {text.socialProof.brands.map((brand) => (
              <span key={brand} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-medium text-foreground/75">
                {brand}
              </span>
            ))}
          </div>
          <p className="text-sm text-muted-foreground/60">{text.socialProof.text}</p>
        </div>

        <div className="hero-animate mt-10 md:mt-14 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground/75">
          {text.proofPoints.map((point) => (
            <span key={point} className="wlx-oh__skill rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              {point}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

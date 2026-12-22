import { ArrowUpRight, Code2, Layers3, ShieldCheck } from "lucide-react"

import { Navbar } from "@/components/navbar"
import { PageStructuredData } from "@/components/page-structured-data"

const siteUrl = "https://whaleleap.studio"
const storeUrl = "https://poletiger.com/"
const productUrl = "https://poletiger.com/products/pt01-electric-dirt-bike"

const content = {
  zh: {
    title: "POLETIGER：为电动越野车构建 Shopify 品牌与商品体验",
    summary: "WhaleLeap Studio 负责 POLETIGER 的网站设计、Shopify 主题开发与商品页。已发布主题把产品展示、购买信息、技术规格和常见问题组织为可配置的页面区块。",
    eyebrow: "SHOPIFY CASE STUDY / ELECTRIC MOBILITY",
    intro: "电动越野车需要让骑行体验与购买判断同时清晰。POLETIGER 的店铺把品牌表达、车型发现和商品信息放在连续的浏览路径中。",
    scopeTitle: "我们的交付范围",
    scope: ["网站设计与品牌页面结构", "Shopify 主题开发", "商品详情页与可配置内容区块"],
    journeyTitle: "从品牌首页进入车型决策",
    journeyBody: "线上首页呈现品牌主张、车型入口、骑行内容和常见问题。商品页继续承接产品媒体、价格、选项、购买动作和技术信息。",
    sourceTitle: "商品页如何组织信息",
    sourceBody: "已发布主题的商品模板由商品主区、卖点、图文内容、技术规格、常见问题与功能卡片等区块组成。Liquid section schema 为这些模块提供内容配置。这里描述的是已核验的源码结构。",
    cards: [
      { title: "购买信息", body: "商品主区将图片、标题、价格、选项和购买入口放在同一决策区域。" },
      { title: "产品解释", body: "卖点、图文内容和技术规格分层呈现车型信息。" },
      { title: "持续维护", body: "常见问题和其他内容区块通过主题设置与 blocks 组织。" },
    ],
    evidenceTitle: "证据与边界",
    evidenceBody: "本案例依据 POLETIGER 已上线店铺、公开的 WhaleLeap Studio 页脚署名，以及已发布主题的源码快照。没有使用设计稿，也不主张收入、转化率或性能提升。源码结构不等于已验证后台保存、区块重排或全部浏览器交互。",
    storeCta: "访问线上店铺",
    productCta: "查看商品页",
    relatedCta: "查看更多案例",
  },
  en: {
    title: "POLETIGER: A Shopify Brand and Product Experience for Electric Dirt Bikes",
    summary: "WhaleLeap Studio handled POLETIGER website design, Shopify theme development, and product pages. The published theme organizes product presentation, purchase information, specifications, and FAQs into configurable sections.",
    eyebrow: "SHOPIFY CASE STUDY / ELECTRIC MOBILITY",
    intro: "An electric dirt bike storefront needs to communicate the riding experience and support a considered purchase. POLETIGER connects brand expression, model discovery, and product information in one browsing journey.",
    scopeTitle: "Our delivery scope",
    scope: ["Website design and brand page structure", "Shopify theme development", "Product pages and configurable content sections"],
    journeyTitle: "From brand discovery to model decisions",
    journeyBody: "The live homepage presents the brand proposition, model entry points, riding content, and FAQs. Product pages continue with media, price, options, purchase actions, and technical information.",
    sourceTitle: "How the product page is structured",
    sourceBody: "The published theme's product template composes a main product area, highlights, editorial content, technical specifications, FAQs, and feature cards. Liquid section schemas expose content configuration for these modules. This is a source-level description.",
    cards: [
      { title: "Purchase context", body: "The main product area brings imagery, title, price, options, and purchase actions together." },
      { title: "Product education", body: "Highlights, editorial modules, and specifications explain the model in layers." },
      { title: "Ongoing management", body: "FAQs and other content modules are organized through theme settings and blocks." },
    ],
    evidenceTitle: "Evidence and boundaries",
    evidenceBody: "This case draws on the live POLETIGER storefront, its public WhaleLeap Studio footer credit, and a source snapshot of the published theme. No design files are shown. Revenue, conversion, and performance improvements are not claimed. Source structure does not establish tested editor saves, section reordering, or every browser interaction.",
    storeCta: "Visit the live store",
    productCta: "View a product page",
    relatedCta: "Explore more cases",
  },
} as const

export function PoletigerCaseStudyPage({ language = "zh" }: { language?: "zh" | "en" }) {
  const t = content[language]
  const en = language === "en"
  const path = `${en ? "/en" : ""}/case-studies/poletiger`
  const pageUrl = `${siteUrl}${path}`

  return (
    <div className="min-h-screen bg-black text-white">
      <PageStructuredData
        language={language}
        breadcrumbs={[
          { name: en ? "Home" : "首页", url: en ? `${siteUrl}/en` : siteUrl },
          { name: en ? "Case studies" : "案例", url: `${siteUrl}${en ? "/en" : ""}/case-studies` },
          { name: "POLETIGER", url: pageUrl },
        ]}
        page={{ type: "Article", name: t.title, description: t.summary, url: pageUrl, inLanguage: en ? "en" : "zh-CN", about: ["POLETIGER", "Shopify", "Electric dirt bikes", "Theme development"], datePublished: "2026-12-22", dateModified: "2026-12-22" }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <article>
          <header className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 md:px-10 md:pb-28 md:pt-44">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_76%_25%,rgba(184,255,55,0.18),transparent_32%),linear-gradient(145deg,#111a12,#050706_62%)]" />
            <div className="relative mx-auto max-w-[1500px]">
              <p className="font-mono text-sm font-semibold tracking-[0.18em] text-primary">{t.eyebrow}</p>
              <h1 className="mt-6 max-w-5xl text-[clamp(2.7rem,6vw,6.5rem)] font-bold leading-[1.05] tracking-tight">{t.title}</h1>
              <p className="mt-8 max-w-3xl text-lg leading-[1.8] text-white/68 md:text-xl">{t.intro}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href={storeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-black transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{t.storeCta}<ArrowUpRight className="size-5" aria-hidden="true" /></a>
                <a href={productUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{t.productCta}<ArrowUpRight className="size-5" aria-hidden="true" /></a>
              </div>
            </div>
          </header>

          <section className="border-y border-white/10 bg-white/[0.035] px-4 py-16 sm:px-6 md:px-10 md:py-24">
            <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
              <div><p className="font-mono text-sm text-primary">01 / SCOPE</p><h2 className="mt-4 text-3xl font-bold md:text-4xl">{t.scopeTitle}</h2></div>
              <ul className="grid gap-3 sm:grid-cols-3">{t.scope.map((item) => <li key={item} className="rounded-2xl border border-white/15 bg-black/35 p-6 text-lg font-semibold leading-snug">{item}</li>)}</ul>
            </div>
          </section>

          <section className="px-4 py-20 sm:px-6 md:px-10 md:py-28">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
                <div><p className="font-mono text-sm text-primary">02 / LIVE JOURNEY</p><h2 className="mt-4 text-3xl font-bold md:text-4xl">{t.journeyTitle}</h2></div>
                <p className="text-lg leading-[1.8] text-white/65">{t.journeyBody}</p>
              </div>
              <div className="mt-12 grid gap-3 rounded-[2rem] border border-white/15 bg-white/[0.03] p-6 md:grid-cols-3 md:p-9">
                {["BRAND", "MODELS", "PRODUCT"].map((stage, i) => <div key={stage} className="flex items-center gap-5 border-b border-white/10 py-4 last:border-0 md:border-b-0 md:border-r md:px-5 md:last:border-r-0"><span className="font-mono text-sm text-primary">0{i + 1}</span><span className="text-xl font-bold tracking-wide">{stage}</span></div>)}
              </div>
            </div>
          </section>

          <section className="bg-[#0b100d] px-4 py-20 sm:px-6 md:px-10 md:py-28">
            <div className="mx-auto max-w-[1500px]">
              <p className="font-mono text-sm text-primary">03 / THEME ENGINEERING</p>
              <h2 className="mt-4 max-w-4xl text-3xl font-bold md:text-4xl">{t.sourceTitle}</h2>
              <p className="mt-6 max-w-4xl text-lg leading-[1.8] text-white/65">{t.sourceBody}</p>
              <div className="mt-12 grid gap-4 md:grid-cols-3">{t.cards.map((card, i) => { const Icon = [Layers3, Code2, ShieldCheck][i]; return <div key={card.title} className="rounded-[1.5rem] border border-white/15 bg-black/30 p-7"><Icon className="size-7 text-primary" aria-hidden="true" /><h3 className="mt-6 text-xl font-bold">{card.title}</h3><p className="mt-4 leading-7 text-white/60">{card.body}</p></div> })}</div>
            </div>
          </section>

          <section className="px-4 py-20 sm:px-6 md:px-10 md:py-28">
            <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-2 lg:gap-20">
              <div><p className="font-mono text-sm text-primary">04 / EVIDENCE</p><h2 className="mt-4 text-3xl font-bold md:text-4xl">{t.evidenceTitle}</h2></div>
              <div><p className="text-lg leading-[1.8] text-white/65">{t.evidenceBody}</p><a href={en ? "/en/case-studies" : "/case-studies"} className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{t.relatedCta}<ArrowUpRight className="size-5" aria-hidden="true" /></a></div>
            </div>
          </section>
        </article>
      </main>
    </div>
  )
}

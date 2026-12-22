import Image from "next/image"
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
    homeCaption: "当前线上首页首屏：品牌主张、车型视觉与商品入口在同一视野。",
    productEyebrow: "03 / PRODUCT DECISION",
    productTitle: "让车型信息与购买动作在同一页面形成清晰顺序。",
    productBody: "PT01 商品页把车辆媒体放在左侧，标题、价格、颜色选项和购买动作放在右侧；移动端依次呈现媒体与购买信息。我们展示的是线上页面实际状态，不以截图中的价格或规格作为长期承诺。",
    desktopCaption: "PT01 桌面商品页首屏：产品媒体与购买信息并列。",
    mobileCaption: "PT01 手机商品页首屏：媒体先行，购买信息随后进入阅读顺序。",
    captureNote: "线上页面截图采集于 2026 年 12 月 22 日；商品内容与价格可能随店铺运营变化。",
    sourceTitle: "商品页背后的模块结构",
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
    homeCaption: "Current live homepage first viewport: brand proposition, bike imagery, and a product entry in one view.",
    productEyebrow: "03 / PRODUCT DECISION",
    productTitle: "Give model information and purchase actions a clear order on one page.",
    productBody: "The PT01 page places bike media on the left, with title, price, color options, and purchase actions on the right. On mobile, media leads into the purchase information. These captures show the live page at one point in time; pictured prices and specifications are not enduring claims.",
    desktopCaption: "PT01 desktop first viewport: product media beside the purchase panel.",
    mobileCaption: "PT01 mobile first viewport: media precedes the purchase details in the reading order.",
    captureNote: "Live storefront captures taken December 22, 2026. Product content and prices may change as the store is managed.",
    sourceTitle: "The modules behind the product page",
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

          <section className="px-4 pb-20 sm:px-6 md:px-10 md:pb-28" aria-label={en ? "Live storefront homepage" : "线上店铺首页"}>
            <div className="mx-auto max-w-[1500px]">
              <figure className="overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#101313] p-2 shadow-[0_28px_90px_rgba(0,0,0,0.55)] sm:p-3">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 px-3 pb-3 pt-1 text-xs text-white/50 sm:px-4">
                  <span className="flex gap-1.5" aria-hidden="true"><i className="size-2 rounded-full bg-white/30" /><i className="size-2 rounded-full bg-white/30" /><i className="size-2 rounded-full bg-white/30" /></span>
                  <span className="truncate font-mono">poletiger.com</span><span className="font-mono text-primary">LIVE</span>
                </div>
                <Image src="/case-studies/poletiger/home-desktop.png" alt={en ? "POLETIGER live homepage with electric dirt bike and Silent Savage campaign" : "POLETIGER 线上首页，展示电动越野车与 Silent Savage 品牌画面"} width={1440} height={900} priority sizes="(max-width: 1530px) 94vw, 1500px" className="h-auto w-full" />
                <figcaption className="px-3 py-4 text-sm leading-6 text-white/55 sm:px-4">{t.homeCaption}</figcaption>
              </figure>
            </div>
          </section>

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

          <section className="border-y border-white/10 bg-white/[0.025] px-4 py-20 sm:px-6 md:px-10 md:py-28">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
                <div><p className="font-mono text-sm text-primary">{t.productEyebrow}</p><h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">{t.productTitle}</h2></div>
                <p className="text-lg leading-[1.8] text-white/65">{t.productBody}</p>
              </div>
              <figure className="mt-12 overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#101313] p-2 sm:p-3">
                <Image src="/case-studies/poletiger/pdp-desktop.png" alt={en ? "Live PT01 desktop product page showing product gallery, option selection and purchase actions" : "PT01 线上桌面商品页，展示商品图库、选项与购买动作"} width={1440} height={980} sizes="(max-width: 1530px) 94vw, 1500px" className="h-auto w-full" />
                <figcaption className="px-3 py-4 text-sm leading-6 text-white/55 sm:px-4">{t.desktopCaption}</figcaption>
              </figure>
              <div className="mt-8 grid items-center gap-8 rounded-[1.5rem] border border-white/15 bg-[#0d100e] p-5 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:p-12">
                <figure className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[1.2rem] border border-white/15 bg-black p-2">
                  <Image src="/case-studies/poletiger/pdp-mobile.png" alt={en ? "Live PT01 mobile product page showing product media followed by title and price" : "PT01 线上手机商品页，产品媒体下方依次出现标题与价格"} width={390} height={844} sizes="(max-width: 1023px) 85vw, 390px" className="h-auto w-full" />
                  <figcaption className="px-3 py-4 text-sm leading-6 text-white/55">{t.mobileCaption}</figcaption>
                </figure>
                <div className="max-w-xl"><span className="font-mono text-sm text-primary">MOBILE / PRODUCT PAGE</span><p className="mt-5 text-2xl font-bold leading-snug md:text-3xl">{en ? "One continuous reading path from product imagery to the purchase decision." : "从产品画面到购买判断，形成连续的手机阅读路径。"}</p><p className="mt-6 text-base leading-7 text-white/55">{t.captureNote}</p></div>
              </div>
            </div>
          </section>

          <section className="bg-[#0b100d] px-4 py-20 sm:px-6 md:px-10 md:py-28">
            <div className="mx-auto max-w-[1500px]">
              <p className="font-mono text-sm text-primary">04 / THEME ENGINEERING</p>
              <h2 className="mt-4 max-w-4xl text-3xl font-bold md:text-4xl">{t.sourceTitle}</h2>
              <p className="mt-6 max-w-4xl text-lg leading-[1.8] text-white/65">{t.sourceBody}</p>
              <div className="mt-12 grid gap-4 md:grid-cols-3">{t.cards.map((card, i) => { const Icon = [Layers3, Code2, ShieldCheck][i]; return <div key={card.title} className="rounded-[1.5rem] border border-white/15 bg-black/30 p-7"><Icon className="size-7 text-primary" aria-hidden="true" /><h3 className="mt-6 text-xl font-bold">{card.title}</h3><p className="mt-4 leading-7 text-white/60">{card.body}</p></div> })}</div>
            </div>
          </section>

          <section className="px-4 py-20 sm:px-6 md:px-10 md:py-28">
            <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-2 lg:gap-20">
              <div><p className="font-mono text-sm text-primary">05 / EVIDENCE</p><h2 className="mt-4 text-3xl font-bold md:text-4xl">{t.evidenceTitle}</h2></div>
              <div><p className="text-lg leading-[1.8] text-white/65">{t.evidenceBody}</p><a href={en ? "/en/case-studies" : "/case-studies"} className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{t.relatedCta}<ArrowUpRight className="size-5" aria-hidden="true" /></a></div>
            </div>
          </section>
        </article>
      </main>
    </div>
  )
}

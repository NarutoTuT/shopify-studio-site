import { LanguageProvider } from "@/components/language-provider"
import { SmoothScrollProvider } from "@/components/smooth-scroll"
import { PoletigerCaseStudyPage } from "@/components/poletiger-case-study-page"
import { createSitePageMetadata } from "@/lib/site-metadata"

export const metadata = createSitePageMetadata({
  title: "POLETIGER Shopify 网站设计与主题开发案例",
  description: "WhaleLeap Studio 为 POLETIGER 交付网站设计、Shopify 主题开发与商品页。查看已上线店铺和可核验的商品模板结构。",
  path: "/case-studies/poletiger",
  language: "zh",
  zhPath: "/case-studies/poletiger",
  enPath: "/en/case-studies/poletiger",
  type: "article",
})

export default function Page() {
  return <LanguageProvider><SmoothScrollProvider><PoletigerCaseStudyPage /></SmoothScrollProvider></LanguageProvider>
}

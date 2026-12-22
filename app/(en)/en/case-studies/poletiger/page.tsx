import { LanguageProvider } from "@/components/language-provider"
import { SmoothScrollProvider } from "@/components/smooth-scroll"
import { PoletigerCaseStudyPage } from "@/components/poletiger-case-study-page"
import { createSitePageMetadata } from "@/lib/site-metadata"

export const metadata = createSitePageMetadata({
  title: "POLETIGER Shopify Website Design and Theme Development Case Study",
  description: "WhaleLeap Studio delivered POLETIGER website design, Shopify theme development, and product pages. Explore the live storefront and verified product-template structure.",
  path: "/en/case-studies/poletiger",
  language: "en",
  zhPath: "/case-studies/poletiger",
  enPath: "/en/case-studies/poletiger",
  type: "article",
})

export default function Page() {
  return <LanguageProvider initialLanguage="en"><SmoothScrollProvider><PoletigerCaseStudyPage language="en" /></SmoothScrollProvider></LanguageProvider>
}

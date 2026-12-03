import { LearnArticlePage } from "@/components/learn-article-page"
import { existingStoreFixVsRebuildArticle as article } from "@/lib/shopify-existing-store-fix-vs-rebuild-article"
import { createSitePageMetadata } from "@/lib/site-metadata"

const path = `/learn/${article.slug}`

export const metadata = createSitePageMetadata({
  title: article.title,
  description: article.description,
  path,
  language: "zh",
  zhPath: path,
  type: "article",
})

export default function Page() {
  return <LearnArticlePage article={article} />
}

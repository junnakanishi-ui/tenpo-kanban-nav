import type { GuideArticle, GuideCategorySlug } from "./types"
import { ARTICLES_BASICS } from "./articles/basics"
import { ARTICLES_COST } from "./articles/cost"
import { ARTICLES_DESIGN } from "./articles/design"
import { ARTICLES_RULES } from "./articles/rules"
import { ARTICLES_DIY } from "./articles/diy-materials"
import { ARTICLES_OPENING } from "./articles/opening"
import { ARTICLES_MAINTENANCE } from "./articles/maintenance"

export * from "./types"
export * from "./categories"

const ALL: GuideArticle[] = [
  ...ARTICLES_BASICS,
  ...ARTICLES_COST,
  ...ARTICLES_DESIGN,
  ...ARTICLES_RULES,
  ...ARTICLES_DIY,
  ...ARTICLES_OPENING,
  ...ARTICLES_MAINTENANCE,
]

/** 公開日の新しい順 */
export const GUIDE_ARTICLES: GuideArticle[] = [...ALL].sort((a, b) =>
  (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt)
)

export const GUIDE_SLUGS = GUIDE_ARTICLES.map((a) => a.slug)

export function getGuide(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((a) => a.slug === slug)
}

export function getGuidesByCategory(category: GuideCategorySlug): GuideArticle[] {
  return GUIDE_ARTICLES.filter((a) => a.category === category)
}

/** 関連記事：明示指定 → 同カテゴリの新着 で最大 n 件 */
export function getRelatedGuides(article: GuideArticle, n = 3): GuideArticle[] {
  const explicit = (article.related?.guides ?? []).map((s) => getGuide(s)).filter((a): a is GuideArticle => Boolean(a))
  const same = getGuidesByCategory(article.category).filter((a) => a.slug !== article.slug && !explicit.some((e) => e.slug === a.slug))
  return [...explicit, ...same].slice(0, n)
}

/** 看板種類LPから参照する関連記事 */
export function getGuidesForSignType(slug: string, n = 3): GuideArticle[] {
  return GUIDE_ARTICLES.filter((a) => a.related?.signTypes?.includes(slug)).slice(0, n)
}

/** 業種LPから参照する関連記事 */
export function getGuidesForIndustry(slug: string, n = 3): GuideArticle[] {
  return GUIDE_ARTICLES.filter((a) => a.related?.industries?.includes(slug)).slice(0, n)
}

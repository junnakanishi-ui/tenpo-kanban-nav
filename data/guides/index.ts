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

/**
 * 看板ページ・業種ページの末尾に出す記事。そのページを読んだ人の「次の疑問」に合う3本を選んである。
 * ここに無いページは、related に入っている記事を新しい順に出す。
 */
const FOR_SIGN_TYPE: Record<string, string[]> = {
  "plate-sign": ["aluminum-composite-panel", "sign-size-guide", "sign-cost"],
  "acrylic-sign": ["sign-materials", "sign-fonts", "facade-design"],
  "karup-letter": ["sign-fonts", "tenant-sign-rules", "sign-materials"],
  "stainless-letter": ["sign-materials", "sign-fonts", "facade-design"],
  "channel-letter": ["led-sign-basics", "led-sign-electricity", "facade-design"],
  "led-sign": ["led-sign-basics", "led-sign-electricity", "inuki-store-signs"],
  "storefront-banner": ["sign-lead-time", "sign-colors", "sign-typhoon-safety"],
  "window-sign": ["cutting-sheet-how-to", "sign-for-second-floor", "open-close-sign"],
  "stand-sign": ["a-frame-sign-guide", "chalkboard-sign-tips", "sign-copywriting"],
  "projecting-sign": ["road-use-permit", "sign-for-second-floor", "sign-inspection-guide"],
  "original-nobori": ["nobori-size-guide", "nobori-design-tips", "nobori-pole-stand"],
  "freestanding-sign": ["parking-signs", "outdoor-advertisement-ordinance", "useful-life-and-depreciation"],
}

const FOR_INDUSTRY: Record<string, string[]> = {
  restaurant: ["restaurant-opening-checklist", "inuki-store-signs", "sign-marketing"],
  cafe: ["chalkboard-sign-tips", "facade-design", "inuki-store-signs"],
  izakaya: ["inuki-store-signs", "led-sign-basics", "sign-for-second-floor"],
  ramen: ["inuki-store-signs", "led-sign-basics", "nobori-design-tips"],
  bakery: ["facade-design", "a-frame-sign-guide", "sign-lead-time"],
  "bar-snack": ["led-sign-basics", "sign-for-second-floor", "led-sign-electricity"],
  "beauty-salon": ["salon-opening-signs", "sign-for-second-floor", "sign-fonts"],
  "osteopathic-clinic": ["clinic-opening-signs", "sign-copywriting", "parking-signs"],
  "medical-clinic": ["parking-signs", "sign-size-guide", "outdoor-advertisement-ordinance"],
  dental: ["parking-signs", "sign-for-second-floor", "sign-size-guide"],
  "real-estate": ["nobori-design-tips", "parking-signs", "sign-copywriting"],
  "cram-school": ["sign-for-second-floor", "cutting-sheet-how-to", "nobori-design-tips"],
  "music-school": ["sign-fonts", "sign-size-guide", "sign-for-second-floor"],
  office: ["sign-materials", "tenant-sign-rules", "useful-life-and-depreciation"],
  "factory-warehouse": ["sign-size-guide", "parking-signs", "outdoor-advertisement-ordinance"],
}

function pick(slugs: string[] | undefined, fallback: () => GuideArticle[], n: number): GuideArticle[] {
  const items = (slugs ?? []).map(getGuide).filter((a): a is GuideArticle => Boolean(a))
  return (items.length > 0 ? items : fallback()).slice(0, n)
}

/** 看板種類LPから参照する関連記事 */
export function getGuidesForSignType(slug: string, n = 3): GuideArticle[] {
  return pick(FOR_SIGN_TYPE[slug], () => GUIDE_ARTICLES.filter((a) => a.related?.signTypes?.includes(slug)), n)
}

/** 業種LPから参照する関連記事 */
export function getGuidesForIndustry(slug: string, n = 3): GuideArticle[] {
  return pick(FOR_INDUSTRY[slug], () => GUIDE_ARTICLES.filter((a) => a.related?.industries?.includes(slug)), n)
}

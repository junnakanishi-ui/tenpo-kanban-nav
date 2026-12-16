import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { GuideCard } from "@/components/guide/guide-card"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { getGuide, getGuidesForIndustry, getGuidesForSignType, GUIDE_ARTICLES, type GuideArticle } from "@/data/guides"
import { ROUTES } from "@/lib/routes"

type Props = {
  /** 看板種類の slug か業種の slug */
  signType?: string
  industry?: string
  /** 記事 slug を直接指定する場合 */
  slugs?: string[]
  title?: string
  className?: string
}

/** LP・業種ページの末尾に表示する関連記事ブロック */
export function LpRelatedGuides({ signType, industry, slugs, title = "あわせて読みたい、看板の基礎知識", className = "bg-background" }: Props) {
  let items: GuideArticle[] = slugs
    ? slugs.map((s) => getGuide(s)).filter((a): a is GuideArticle => Boolean(a))
    : signType
      ? getGuidesForSignType(signType, 3)
      : industry
        ? getGuidesForIndustry(industry, 3)
        : []
  if (items.length < 3) {
    const fill = GUIDE_ARTICLES.filter((a) => a.featured && !items.some((i) => i.slug === a.slug))
    items = [...items, ...fill].slice(0, 3)
  }
  if (items.length === 0) return null
  return (
    <section aria-labelledby="lp-guides-heading" className={className}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="lp-guides-heading" eyebrow="GUIDE" title={title} lead="費用の相場・デザインのコツ・条例や点検のルールなど、看板製作会社のスタッフが書いた記事です。" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
          {items.map((a) => (
            <li key={a.slug}>
              <GuideCard article={a} />
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link href={ROUTES.guide} className="inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline">
            看板の知識・ガイド記事をすべて見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

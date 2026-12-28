import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { GuideCard } from "@/components/guide/guide-card"
import { GUIDE_ARTICLES, GUIDE_CATEGORIES } from "@/data/guides"
import { ROUTES, guideCategoryPath } from "@/lib/routes"
import { SectionHeading } from "@/components/site/section-heading"

/** トップページ：看板の知識（記事）への導線 */
export function GuideTeaser() {
  const featured = GUIDE_ARTICLES.filter((a) => a.featured).slice(0, 3)
  const items = featured.length >= 3 ? featured : GUIDE_ARTICLES.slice(0, 3)
  if (items.length === 0) return null
  return (
    <section id="guide" aria-labelledby="guide-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="guide-heading"
          title="作る前に読んでおきたい、看板の知識"
          lead="種類と値段、目立つデザインのコツ、守るべき決まり。看板を作っている会社のスタッフが、写真つきで書いています。"
          action={
            <Link href={ROUTES.guide} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
              すべての記事を見る
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="swipe mt-8 grid gap-6 sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
          {items.map((a) => (
            <li key={a.slug}>
              <GuideCard article={a} />
            </li>
          ))}
        </ul>
        <ul className="mt-7 flex flex-wrap gap-2.5">
          {GUIDE_CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={guideCategoryPath(c.slug)}
                className="inline-flex min-h-11 items-center rounded-full bg-secondary px-5 text-base font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

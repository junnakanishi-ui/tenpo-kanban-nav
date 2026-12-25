import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { GuideCard } from "@/components/guide/guide-card"
import { GUIDE_ARTICLES, GUIDE_CATEGORIES } from "@/data/guides"
import { ROUTES, guideCategoryPath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

/** トップページ：看板の知識（記事）への導線 */
export function GuideTeaser() {
  const featured = GUIDE_ARTICLES.filter((a) => a.featured).slice(0, 3)
  const items = featured.length >= 3 ? featured : GUIDE_ARTICLES.slice(0, 3)
  if (items.length === 0) return null
  return (
    <section id="guide" aria-labelledby="guide-heading" className="bg-muted/50">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">GUIDE</p>
          <h2 id="guide-heading" className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            <Jp>看板のこと、作る前に知っておきたい知識</Jp>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-foreground">
            看板の種類と費用の相場、目立つデザインのコツ、条例や点検のルール。看板製作会社のスタッフが、お客様から日々受ける質問をもとに書いています。
          </p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <li key={a.slug}>
              <GuideCard article={a} />
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {GUIDE_CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={guideCategoryPath(c.slug)} className="inline-flex rounded-full bg-card px-4 py-2 text-xs font-bold text-primary ring-1 ring-border hover:bg-secondary">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 text-center">
          <Link href={ROUTES.guide} className="inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline">
            すべての記事を見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { getGuide, getGuidesForIndustry, getGuidesForSignType, GUIDE_ARTICLES, type GuideArticle } from "@/data/guides"
import { guidePath, ROUTES } from "@/lib/routes"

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
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <SectionHeading
          id="lp-guides-heading"
          title={title}
          action={
            <Link href={ROUTES.guide} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
              記事をすべて見る
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="mt-7 divide-y divide-border border-y border-border md:mt-9">
          {items.map((a) => (
            <li key={a.slug}>
              <Link href={guidePath(a.slug)} className="group flex items-center gap-4 py-4 md:gap-8 md:py-5">
                <span className="relative block aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40 md:w-52 md:rounded-2xl">
                  <Image src={a.hero.src} alt="" fill sizes="(min-width: 768px) 208px, (min-width: 640px) 160px, 112px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-black leading-[1.5] text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
                    <Jp>{a.title.split("｜")[0]}</Jp>
                  </span>
                  <span className="mt-1 block text-[15px] leading-[1.7] text-foreground md:text-base">
                    <Jp>{a.title.split("｜")[1] ?? a.summary[0] ?? a.description}</Jp>
                  </span>
                </span>
                <ArrowRight className="hidden h-6 w-6 shrink-0 text-accent sm:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

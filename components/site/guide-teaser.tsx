import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { GuideCard } from "@/components/guide/guide-card"
import { GUIDE_ARTICLES, GUIDE_CATEGORIES, getGuide } from "@/data/guides"
import { ROUTES, guideCategoryPath, guidePath } from "@/lib/routes"
import { SectionHeading } from "@/components/site/section-heading"
import { Jp, JpLines } from "@/components/site/jp"

/**
 * いまだけ大事な話題を、記事の下に1本だけ出す。無いときは null
 * until の日を過ぎてから公開すると、自動で出なくなる（別の話題に差し替えるか、null にする）
 */
const TOPIC: { slug: string; until: string; who: string; title: string; text: string } | null = {
  slug: "food-tax-menu-prices",
  until: "2027-05-01",
  who: "飲食店・食べ物を売るお店の方へ",
  title: "4月1日から、持ち帰りの消費税が1%に。看板の値段はどう直す？",
  text: "店内だけのお店は、直さなくて大丈夫。持ち帰りの値段だけ、安く直す方法をまとめました。",
}

/** トップページ：看板の知識（記事）への導線 */
export function GuideTeaser() {
  const featured = GUIDE_ARTICLES.filter((a) => a.featured).slice(0, 3)
  const items = featured.length >= 3 ? featured : GUIDE_ARTICLES.slice(0, 3)
  if (items.length === 0) return null
  const topic = TOPIC && Date.now() < Date.parse(`${TOPIC.until}T00:00:00+09:00`) ? getGuide(TOPIC.slug) : undefined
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
        {TOPIC && topic && (
          <Link
            href={guidePath(TOPIC.slug)}
            className="group mt-8 grid overflow-hidden rounded-3xl bg-card ring-1 ring-border transition-shadow hover:shadow-lg md:mt-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]"
          >
            <span className="relative block aspect-[16/9] bg-muted md:aspect-auto md:min-h-[17rem]">
              <Image src={topic.hero.src} alt={topic.hero.alt} fill sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 94vw" className="object-cover" />
            </span>
            <span className="flex flex-col justify-center p-5 md:p-9">
              <span className="self-start rounded-full bg-primary px-4 py-1.5 text-[15px] font-bold leading-normal text-primary-foreground">{TOPIC.who}</span>
              <span className="mt-4 block text-[1.375rem] font-black leading-[1.5] text-primary md:text-[1.75rem]">
                <JpLines>{TOPIC.title}</JpLines>
              </span>
              <span className="mt-2.5 block text-base leading-[1.85] text-foreground">
                <Jp>{TOPIC.text}</Jp>
              </span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 group-hover:text-accent">
                直すもの・直さなくてよいものを見る
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
            </span>
          </Link>
        )}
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

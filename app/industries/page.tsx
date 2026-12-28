import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { visualOr } from "@/lib/visual"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { SectionHeading } from "@/components/site/section-heading"
import { Band, MoreLink } from "@/components/service/blocks"
import { SignMap } from "@/components/explain/sign-map"
import { industries } from "@/data/industries"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, industryPath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

export const metadata: Metadata = pageMetadata({
  title: "業種から選ぶ店舗看板｜飲食店・美容室・整体院・クリニック・不動産・塾・オフィス・工場｜店舗看板ナビ",
  description:
    "業種別に“効く看板の組み合わせ”をご提案。飲食店・美容室・サロン・整体院・整骨院・クリニック・歯科・不動産・学習塾・会社・オフィス・工場・倉庫。それぞれの課題、おすすめの看板セット、予算別プラン、載せる文言のアイデア、施工事例。製作のみOK・全国施工対応。",
  path: ROUTES.industries,
})

export default function IndustriesHubPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          title="業種から、看板を選ぶ。"
          lead="同じ看板でも、業種によって“効く使い方”は違います。業種ごとの課題と、おすすめの組み合わせ・予算別プランをまとめました。"
          intro="同じ看板でも、業種によって“効く使い方”は違います。飲食店は業態名を、サロンは入りやすさを、クリニックは診療科目を。業種ごとの課題とおすすめの組み合わせ、予算別プラン、文言のアイデアをまとめました。"
          breadcrumbs={[{ label: "業種から選ぶ" }]}
          primary={{ label: "写真を送って提案をもらう", href: ROUTES.contact }}
          tertiary={{ label: "30秒 看板診断", href: ROUTES.diagnosis }}
          location="industries"
        />

        <Band id="list" labelledBy="list-heading">
          <SectionHeading id="list-heading" title="あなたのお店は、どれに近いですか？" lead="おすすめの組み合わせ・金額・載せる言葉の例が見られます。同じ業種がなくても、近いもので参考になります。" />
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:gap-x-6 md:gap-y-11 lg:grid-cols-3">
            {industries.map((i) => {
              const img = visualOr(`industry-${i.slug}`, { src: i.img, alt: i.alt })
              return (
                <li key={i.slug} className={`${industries.length % 2 === 1 ? "max-lg:first:col-span-2" : ""}`}>
                  <Link href={industryPath(i.slug)} className="group block">
                    <span className="relative block aspect-[3/2] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                      <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) 32vw, 47vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    </span>
                    <span className="mt-3 flex items-center gap-1.5 text-[17px] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
                      <Jp>{i.name}</Jp>
                      <ArrowRight className="hidden h-5 w-5 shrink-0 text-accent sm:block" aria-hidden="true" />
                    </span>
                    <span className="mt-1 hidden text-base leading-[1.75] text-foreground sm:block">{i.desc}</span>
                    <span className="mt-1 block text-[15px] leading-[1.65] text-foreground sm:font-bold sm:text-accent">{i.recommend}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Band>

        <Band labelledBy="common-heading" tone="tint">
          <SectionHeading
            id="common-heading"
            title="どの業種でも、基本はこの4か所です"
            lead="見つけてもらう、何の店かわかってもらう、入るきっかけを作る。看板ごとに役目がちがいます。全部いっぺんにそろえなくても大丈夫です。"
            action={<MoreLink href={ROUTES.signTypes}>看板の種類をすべて見る</MoreLink>}
          />
          <SignMap className="mt-8 md:mt-10" />
        </Band>

        <PageCta
          title="業種と写真を送るだけで、“効く組み合わせ”をご提案します。"
          subtitle="「飲食店で予算10万円」「2階の美容室」など、業種と状況がわかれば十分です。翌営業日までにご提案と概算をお返しします。"
          location="industries"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

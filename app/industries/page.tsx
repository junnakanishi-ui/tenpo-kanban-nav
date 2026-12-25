import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { visualOr } from "@/lib/visual"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { industries } from "@/data/industries"
import { INDUSTRY_LPS } from "@/data/industries-lp"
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
          eyebrow="BY INDUSTRY"
          title="業種から、看板を選ぶ。"
          lead="同じ看板でも、業種によって“効く使い方”は違います。業種ごとの課題と、おすすめの組み合わせ・予算別プランをまとめました。"
          intro="同じ看板でも、業種によって“効く使い方”は違います。飲食店は業態名を、サロンは入りやすさを、クリニックは診療科目を。業種ごとの課題とおすすめの組み合わせ、予算別プラン、文言のアイデアをまとめました。"
          breadcrumbs={[{ label: "業種から選ぶ" }]}
          primary={{ label: "写真を送って提案をもらう", href: ROUTES.contact }}
          tertiary={{ label: "30秒 看板診断", href: ROUTES.diagnosis }}
          location="industries"
        />

        <section aria-labelledby="list-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="list-heading" eyebrow="INDUSTRIES" title="あなたの業種を選んでください" lead="近い業種のページでも参考になります。見つからない場合はお問い合わせください。" />
            <ul className="cards-3 mt-10 md:mt-12">
              {industries.map((i) => {
                const lp = INDUSTRY_LPS.find((l) => l.slug === i.slug)
                const img = visualOr(`industry-${i.slug}`, { src: i.img, alt: i.alt })
                return (
                  <li key={i.slug}>
                    <Link href={industryPath(i.slug)} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-shadow hover:shadow-lg">
                      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                        <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-lg font-black text-primary">{i.name}</p>
                        <p className="mt-1 text-xs font-bold text-accent">おすすめ：{i.recommend}</p>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{lp ? lp.hero.title.replace(/\n/g, "") : i.desc}</p>
                        <p className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                          業種別の看板を見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </p>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="common-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="common-heading" eyebrow="BASICS" title="どの業種にも共通する、看板の基本" />
            <div className="mt-10 grid gap-5 md:grid-cols-3 md:mt-12">
              {[
                { title: "① 通りから“見つけてもらう”", desc: "壁面の正面看板は正面からしか見えません。歩く人には突き出し看板、車には自立看板が「ここにある」を伝えます。" },
                { title: "② 入口で“何の店か”を確認してもらう", desc: "店名・業種・営業時間。ファサード看板とウィンドウサインで、初めての人の不安をなくします。" },
                { title: "③ 店先で“今”を伝えて後押しする", desc: "メニュー・料金・キャンペーン。スタンド看板・店頭幕・のぼりは、入店の最後の一押しです。" },
              ].map((b) => (
                <div key={b.title} className="rounded-2xl bg-card p-6 ring-1 ring-border">
                  <h3 className="font-black text-primary"><Jp>{b.title}</Jp></h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href={ROUTES.signTypes} className="inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline">
                看板の種類一覧を見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <PageCta
          title="業種と写真を送るだけで、“効く組み合わせ”をご提案します。"
          subtitle="「飲食店で予算10万円」「2階の美容室」など、業種と状況がわかれば十分です。翌営業日までにご提案と概算をお返しします。"
          location="industries"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

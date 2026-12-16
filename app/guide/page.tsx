import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, Coins, Palette, Scale, Hammer, Store, Wrench } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { GuideCard } from "@/components/guide/guide-card"
import { GUIDE_ARTICLES, GUIDE_CATEGORIES, getGuidesByCategory } from "@/data/guides"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guideCategoryPath } from "@/lib/routes"

export const metadata: Metadata = pageMetadata({
  title: "看板の知識・ガイド｜種類・費用・デザイン・法律・自作・点検撤去がわかる記事一覧｜店舗看板ナビ",
  description:
    "看板の種類と名前、製作費・施工費の相場、目立つデザインのコツ、屋外広告物条例や許可申請、アルミ複合板・カッティングシートなど資材の選び方、点検・修理・撤去まで。看板製作会社のスタッフが、店舗オーナーの疑問に答える記事をまとめました。",
  path: ROUTES.guide,
})

const ICONS = {
  basics: BookOpen,
  cost: Coins,
  design: Palette,
  rules: Scale,
  "diy-materials": Hammer,
  opening: Store,
  maintenance: Wrench,
} as const

export default function GuideHubPage() {
  const featured = GUIDE_ARTICLES.filter((a) => a.featured).slice(0, 3)
  const latest = GUIDE_ARTICLES.filter((a) => !featured.includes(a)).slice(0, 9)

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="GUIDE"
          title={"看板のこと、\n作る前に知っておきたいことを全部。"}
          lead="看板の種類と名前、費用の相場、目立つデザインのコツ、条例や許可申請、資材の選び方、点検・撤去まで。1990年創業の看板製作会社のスタッフが、お客様から日々受ける質問をもとに書いています。読んだあとは、そのまま写真を送って無料で相談できます。"
          breadcrumbs={[{ label: "看板の知識・ガイド" }]}
          badges={["記事を読んでそのまま無料相談", "製作のみ・施工・撤去 全国対応", "資材だけの購入は通販サイトへ"]}
          primary={{ label: "写真を送って相談する", href: ROUTES.contact }}
          tertiary={{ label: "看板の種類と価格を見る", href: ROUTES.signTypes }}
          location="guide-hub"
        />

        {/* カテゴリ */}
        <section aria-labelledby="cat-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
            <SectionHeading id="cat-heading" eyebrow="CATEGORIES" title="知りたいことから探す" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GUIDE_CATEGORIES.map((c) => {
                const Icon = ICONS[c.slug]
                const count = getGuidesByCategory(c.slug).length
                return (
                  <li key={c.slug}>
                    <Link href={guideCategoryPath(c.slug)} className="group flex h-full flex-col rounded-2xl bg-card p-5 ring-1 ring-border transition-colors hover:bg-secondary">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary group-hover:bg-card">
                          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-bold text-muted-foreground">{count}記事</span>
                      </div>
                      <p className="mt-4 text-lg font-black text-primary">{c.name}</p>
                      <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                      <p className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                        記事を見る <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </p>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* 注目記事 */}
        {featured.length > 0 && (
          <section aria-labelledby="featured-heading" className="bg-muted/50">
            <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
              <SectionHeading id="featured-heading" eyebrow="START HERE" title="まず読んでほしい3本" lead="看板を初めて作る方は、この3本で全体像がつかめます。" />
              <ul className="mt-10 grid gap-5 lg:grid-cols-3">
                {featured.map((a) => (
                  <li key={a.slug}>
                    <GuideCard article={a} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* 新着 */}
        <section aria-labelledby="latest-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
            <SectionHeading id="latest-heading" eyebrow="ARTICLES" title="新着・更新記事" />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((a) => (
                <li key={a.slug}>
                  <GuideCard article={a} />
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GUIDE_CATEGORIES.map((c) => (
                <Link key={c.slug} href={guideCategoryPath(c.slug)} className="inline-flex items-center justify-between rounded-2xl bg-card px-5 py-3.5 text-sm font-bold text-primary ring-1 ring-border hover:bg-secondary">
                  {c.name}の記事一覧
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 依頼したい人向け */}
        <section aria-labelledby="order-heading" className="bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
            <SectionHeading id="order-heading" eyebrow="ORDER" title="「読むより、まず相談したい」方はこちら" lead="写真を送るだけで、看板の種類・サイズ・概算金額をご提案します。製作のみ・施工込み・撤去まで全国対応。" />
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                { title: "看板の種類から選ぶ", desc: "11種類の看板を価格・事例つきで解説。", href: ROUTES.signTypes },
                { title: "業種から選ぶ", desc: "飲食店・サロン・クリニックなど業種別の“効く組み合わせ”。", href: ROUTES.industries },
                { title: "料金の目安を見る", desc: "製作費・施工費の相場と概算シミュレーター。", href: ROUTES.price },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex h-full flex-col rounded-2xl bg-card p-6 ring-1 ring-border transition-shadow hover:shadow-lg">
                    <p className="text-lg font-black text-primary">{l.title}</p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{l.desc}</p>
                    <p className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                      見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PageCta
          title="看板の製作・施工・撤去まで、全国どこでもご相談ください。"
          subtitle="製作のみのご依頼も大歓迎。記事を読んで気になったことは、LINEかフォームでそのまま聞いてください。"
          location="guide-hub"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

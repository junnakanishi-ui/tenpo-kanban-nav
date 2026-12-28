import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { SectionHeading } from "@/components/site/section-heading"
import { PhotoColumns, PhotoRows } from "@/components/sign-type-lp/blocks"
import { Band } from "@/components/service/blocks"
import { EcBand } from "@/components/site/ec-band"
import { Jp } from "@/components/site/jp"
import { GuideCard } from "@/components/guide/guide-card"
import { GUIDE_ARTICLES, GUIDE_CATEGORIES, getGuidesByCategory } from "@/data/guides"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guideCategoryPath, guidePath } from "@/lib/routes"
import { MOSAIC, mosaicItem } from "@/lib/card-grid"
import { visual, type VisualSlotId } from "@/lib/visual"

export const metadata: Metadata = pageMetadata({
  title: "看板の知識・ガイド｜種類・費用・デザイン・法律・自作・点検撤去がわかる記事一覧｜店舗看板ナビ",
  description:
    "看板の種類と名前、製作費・施工費の相場、目立つデザインのコツ、屋外広告物条例や許可申請、アルミ複合板・カッティングシートなど資材の選び方、点検・修理・撤去まで。看板製作会社のスタッフが、店舗オーナーの疑問に答える記事をまとめました。",
  path: ROUTES.guide,
})

export default function GuideHubPage() {
  const featured = GUIDE_ARTICLES.filter((a) => a.featured).slice(0, 3)
  const latest = GUIDE_ARTICLES.filter((a) => !featured.includes(a)).slice(0, 9)

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          title={"看板を作る前に、\n知っておきたいこと全部。"}
          lead="種類と名前、費用の相場、目立つデザイン、条例と許可、資材の選び方、点検・撤去まで。看板製作会社のスタッフが、日々の質問をもとに書いています。"
          intro="看板の種類と名前、費用の相場、目立つデザインのコツ、条例や許可申請、資材の選び方、点検・撤去まで。1990年創業の看板製作会社のスタッフが、お客様から日々受ける質問をもとに書いています。読んだあとは、そのまま写真を送って無料で相談できます。"
          breadcrumbs={[{ label: "看板の知識・ガイド" }]}
          badges={["記事を読んでそのまま無料相談", "製作のみ・施工・撤去 全国対応", "資材だけの購入は通販サイトへ"]}
          primary={{ label: "写真を送って相談する", href: ROUTES.contact }}
          tertiary={{ label: "看板の種類と価格を見る", href: ROUTES.signTypes }}
          location="guide-hub"
        />

        {/* カテゴリ */}
        <Band labelledBy="cat-heading">
          <SectionHeading id="cat-heading" title="知りたいことから探す" />
          <ul className={`${MOSAIC} mt-7 !gap-x-4 !gap-y-8 md:mt-9 md:!gap-x-6 md:!gap-y-10`}>
            {GUIDE_CATEGORIES.map((c, i) => {
              const photo = visual(`guide-cat-${c.slug}` as VisualSlotId)
              return (
                <li key={c.slug} className={mosaicItem(i, GUIDE_CATEGORIES.length)}>
                  <Link href={guideCategoryPath(c.slug)} className="group block">
                    <span className="relative block aspect-[3/2] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) 32vw, 47vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    </span>
                    <span className="mt-3 block text-[17px] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
                      <Jp>{c.name}</Jp>
                    </span>
                    <span className="mt-1 hidden text-base leading-[1.75] text-foreground sm:block">{c.desc}</span>
                    <span className="mt-1.5 block text-[15px] font-bold text-accent">{getGuidesByCategory(c.slug).length}本の記事</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Band>

        {/* 注目記事 */}
        {featured.length > 0 && (
          <Band labelledBy="featured-heading" tone="tint">
            <SectionHeading id="featured-heading" title="はじめての方は、この3本から" lead="看板の種類、値段、デザイン。この3本で、だいたいのことがわかります。" />
            <PhotoRows
              className="mt-8 md:mt-10"
              items={featured.map((a) => {
                const [head, sub] = a.title.split("｜")
                return { id: a.slug, title: head, sub, text: a.summary[0] ?? a.description, image: a.hero, href: guidePath(a.slug), linkLabel: "この記事を読む" }
              })}
            />
          </Band>
        )}

        {/* 新着 */}
        <Band labelledBy="latest-heading">
          <SectionHeading id="latest-heading" title="新しい記事" />
          <ul className="mt-7 grid gap-x-6 gap-y-7 sm:grid-cols-2 md:mt-9 md:gap-y-11 lg:grid-cols-3">
            {latest.map((a) => (
              <li key={a.slug}>
                <GuideCard article={a} compact />
              </li>
            ))}
          </ul>
        </Band>

        <EcBand location="guide-hub" />

        {/* 依頼したい人向け */}
        <Band labelledBy="order-heading">
          <SectionHeading id="order-heading" title="読むより、まず見たい方へ" lead="写真と値段から、作りたい看板を探せます。" />
          <PhotoColumns
            className="mt-8 md:mt-10"
            items={[
              { id: "types", title: "看板の種類から選ぶ", text: "12種類の看板を、写真と金額でくらべられます。", image: { src: "/images/sign-types/plate-sign.jpg", alt: "店舗の壁に付けたプレート看板" }, href: ROUTES.signTypes, linkLabel: "看板の種類を見る" },
              { id: "industries", title: "業種から選ぶ", text: "飲食店・サロン・クリニックなど、15の業種ごとにおすすめの組み合わせをまとめました。", image: { src: "/images/industries/restaurant.jpg", alt: "飲食店の店構え" }, href: ROUTES.industries, linkLabel: "業種から選ぶ" },
              { id: "price", title: "金額から選ぶ", text: "5万円以内、10万円前後など、その予算でできることがわかります。", image: { src: "/images/price-ranges/budget-small.jpg", alt: "店頭幕とスタンド看板を置いた店先" }, href: ROUTES.price, linkLabel: "料金の目安を見る" },
            ]}
          />
        </Band>

        <PageCta
          title="看板の製作・施工・撤去まで、全国どこでもご相談ください。"
          subtitle="製作のみのご依頼も大歓迎。記事を読んで気になったことは、LINEかフォームでそのまま聞いてください。"
          location="guide-hub"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

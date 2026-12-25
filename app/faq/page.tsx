import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { FaqAccordion } from "@/components/site/faq-list"
import { JsonLd, faqLd } from "@/components/seo/json-ld"
import { ALL_FAQS, FAQ_GROUPS } from "@/data/faq"
import { pageMetadata } from "@/lib/seo"
import { ROUTES } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

export const metadata: Metadata = pageMetadata({
  title: "よくある質問｜料金・製作のみ・全国施工・デザイン・納期・お支払い｜店舗看板ナビ",
  description:
    "店舗看板の料金目安、見積もりの内訳、製作のみの依頼、ご自身での取り付け、全国施工の費用・許可申請、デザインデータ、納期、お支払い・キャンセル・保証、LINEでの相談方法まで。店舗看板ナビに寄せられる質問にまとめてお答えします。",
  path: ROUTES.faq,
})

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd data={faqLd(ALL_FAQS.map((f) => ({ q: f.question, a: f.answer })))} />
      <main>
        <PageHero
          eyebrow="FAQ"
          title="よくあるご質問"
          lead="料金・製作のみ・全国施工・デザイン・納期・お支払いについて、よくいただくご質問にお答えします。"
          breadcrumbs={[{ label: "よくある質問" }]}
          location="faq"
        />

        <section aria-label="質問のカテゴリ" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14">
            <ul className="flex flex-wrap justify-center gap-2">
              {FAQ_GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="inline-flex rounded-full bg-card px-4 py-2 text-sm font-bold text-primary ring-1 ring-border transition-colors hover:bg-secondary">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {FAQ_GROUPS.map((g, i) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`} className={i % 2 === 0 ? "bg-muted/50" : "bg-background"}>
            <div className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-16">
              <div className="mx-auto max-w-4xl">
                <h2 id={`${g.id}-heading`} className="text-2xl font-black text-primary md:text-3xl"><Jp>{g.title}</Jp></h2>
                <p className="mt-2 text-sm text-muted-foreground">{g.lead}</p>
                <div className="mt-6">
                  <FaqAccordion items={g.items} />
                </div>
              </div>
            </div>
          </section>
        ))}

        <section aria-label="関連ページ" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14">
            <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-3">
              {[
                { label: "料金の目安を見る", href: ROUTES.price },
                { label: "ご依頼の流れを見る", href: ROUTES.flow },
                { label: "30秒 看板診断をする", href: ROUTES.diagnosis },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="rounded-2xl bg-card p-4 text-center text-sm font-bold text-primary ring-1 ring-border transition-colors hover:bg-secondary">
                  {l.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        <LpRelatedGuides slugs={["types-of-signs", "sign-cost", "outdoor-advertisement-ordinance"]} title="よくある質問の背景を、記事でくわしく" className="bg-muted/50" />
        <PageCta
          title="答えが見つからなければ、そのまま聞いてください。"
          subtitle="LINE・フォームは24時間受付。写真を添えていただければ、より具体的にお答えできます。"
          location="faq"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { SplitSection } from "@/components/site/section-heading"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { FaqAccordion } from "@/components/site/faq-list"
import { JsonLd, faqLd } from "@/components/seo/json-ld"
import { ALL_FAQS, FAQ_GROUPS } from "@/data/faq"
import { pageMetadata } from "@/lib/seo"
import { ROUTES } from "@/lib/routes"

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
          title="よくあるご質問"
          lead="料金・製作のみ・全国施工・デザイン・納期・お支払いについて、よくいただくご質問にお答えします。"
          breadcrumbs={[{ label: "よくある質問" }]}
          location="faq"
        />

        <section aria-label="質問の種類" className="bg-background">
          <div className="mx-auto max-w-content px-4 pt-10 md:px-6 md:pt-14">
            <ul className="flex flex-wrap gap-2.5">
              {FAQ_GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full bg-secondary px-5 text-base font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {FAQ_GROUPS.map((g, i) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`} className={`scroll-mt-20 ${i % 2 === 0 ? "bg-background" : "bg-secondary"}`}>
            <div className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-20">
              <SplitSection id={`${g.id}-heading`} title={g.title} lead={g.lead}>
                <FaqAccordion items={g.items} />
              </SplitSection>
            </div>
          </section>
        ))}

        <LpRelatedGuides slugs={["types-of-signs", "sign-cost", "outdoor-advertisement-ordinance"]} title="もっとくわしく知りたい方へ" className={FAQ_GROUPS.length % 2 === 0 ? "bg-background" : "bg-secondary"} />
        <PageCta
          title="答えが見つからなければ、そのまま聞いてください。"
          subtitle="LINE・フォームは24時間受付。写真を添えていただければ、より具体的にお答えできます。"
          location="faq"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { signTypePath } from "@/lib/routes"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { EcSection } from "@/components/sign-type-lp/blocks"
import { STATIC_EC } from "@/data/sign-types/static-ec"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { Hero } from "@/components/sign-type-lp/karup/hero"
import { WhatIsSection } from "@/components/sign-type-lp/karup/what-is-section"
import { MaterialFinishSection } from "@/components/sign-type-lp/karup/material-finish-section"
import { PriceSimulator } from "@/components/sign-type-lp/karup/price-simulator"
import { SpecGuideSection } from "@/components/sign-type-lp/karup/spec-guide-section"
import { PriceList } from "@/components/sign-type-lp/karup/price-list"
import { VsOthersSection } from "@/components/sign-type-lp/karup/vs-others-section"
import { IndustrySection } from "@/components/sign-type-lp/karup/industry-section"
import { VariationSection } from "@/components/sign-type-lp/karup/variation-section"
import { ConstructionSection } from "@/components/sign-type-lp/karup/construction-section"
import { FaqSection } from "@/components/sign-type-lp/karup/faq-section"
import { RelatedLinksSection } from "@/components/sign-type-lp/karup/related-links-section"
import { FinalCtaKarup } from "@/components/sign-type-lp/karup/final-cta-karup"
import { SignBasics } from "@/components/explain/sign-basics"
import { SectionHeading } from "@/components/site/section-heading"

export const metadata: Metadata = pageMetadata({
  title: "カルプ文字（立体文字）｜デザイン・製作・全国施工｜店舗看板ナビ",
  description:
    "カルプ文字（立体文字）のデザイン・製作・全国施工まで対応。軽量でコスパが良く、お店の正面・オフィスの受付・店内の文字に人気。文字の高さ・厚み・仕上げを選ぶだけで概算がわかる料金シミュレーター付き。製作のみ・施工込みどちらもご相談可能。",
  path: signTypePath("karup-letter"),
  image: "/images/sign-types/karup-letter.jpg",
  imageAlt: "カルプ文字（立体文字）の施工例",
})

export default function KarupLetterPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={[
          serviceLd({
            name: "カルプ文字（立体文字）の製作・全国施工",
            description: "カルプ文字（立体文字）のデザイン・製作・全国施工。製作のみのご依頼も歓迎。",
            path: signTypePath("karup-letter"),
            image: "/images/sign-types/karup-letter.jpg",
          }),
        ]}
      />
      <main>
        <Hero />
        <SignBasics slug="karup-letter" />
        <WhatIsSection />
        <MaterialFinishSection />
        <section id="simulator" aria-labelledby="karup-simulator-heading" className="bg-primary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading dark id="karup-simulator-heading" title="文字の大きさを選ぶと、すぐに金額がわかります" lead="カルプ文字の料金計算です。色・高さ・厚み・仕上げを選んでみてください。" />
            <div className="mt-10 md:mt-12">
              <PriceSimulator />
            </div>
          </div>
        </section>
        <SpecGuideSection />
        <PriceList />
        <VsOthersSection />
        <IndustrySection />
        <VariationSection />
        <ConstructionSection />
        <FaqSection />
        <EcSection {...STATIC_EC["karup-letter"]} st="カルプ文字" slug="karup-letter" className="bg-background" />
        <RelatedLinksSection />
        <LpRelatedGuides signType="karup-letter" className="bg-background" />
        <FinalCtaKarup />
      </main>
      <SiteFooter />
    </div>
  )
}

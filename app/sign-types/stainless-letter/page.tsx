import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { signTypePath } from "@/lib/routes"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { EcSection, RelatedSigns } from "@/components/sign-type-lp/blocks"
import { STATIC_EC } from "@/data/sign-types/static-ec"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { Hero } from "@/components/sign-type-lp/stainless/hero"
import { WhatIsSection } from "@/components/sign-type-lp/stainless/what-is-section"
import { FinishSection } from "@/components/sign-type-lp/stainless/finish-section"
import { MountingSection } from "@/components/sign-type-lp/stainless/mounting-section"
import { PriceSimulator } from "@/components/sign-type-lp/stainless/price-simulator"
import { VsOthersSection } from "@/components/sign-type-lp/stainless/vs-others-section"
import { SpecRangeSection } from "@/components/sign-type-lp/stainless/spec-range-section"
import { CaseSection } from "@/components/sign-type-lp/stainless/case-section"
import { FaqSection } from "@/components/sign-type-lp/stainless/faq-section"
import { FinalCtaStainless } from "@/components/sign-type-lp/stainless/final-cta-stainless"
import { SignBasics } from "@/components/explain/sign-basics"
import { SectionHeading } from "@/components/site/section-heading"

export const metadata: Metadata = pageMetadata({
  title: "ステンレス切文字看板｜高級感のある金属サイン・全国施工｜店舗看板ナビ",
  description:
    "ステンレス切文字（SUS304）のデザイン・製作・全国施工まで対応。屋外の店舗ファサード・社名サインから、オフィス内装のロゴ掲示まで。ヘアライン・鏡面・塗装・チタンゴールドの4仕上げ、ボルト出し／両面テープから選べます。仕上げとサイズを選ぶだけで1文字あたりの概算がわかる料金シミュレーター付き。製作のみ・施工込みどちらもご相談可能。",
  path: signTypePath("stainless-letter"),
  image: "/images/sign-types/stainless-letter/hero.jpg",
  imageAlt: "ステンレス切文字看板の施工例",
})

export default function StainlessLetterPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={[
          serviceLd({
            name: "ステンレス切文字の製作・全国施工",
            description: "ステンレス切文字（SUS304）のデザイン・製作・全国施工。製作のみのご依頼も歓迎。",
            path: signTypePath("stainless-letter"),
            image: "/images/sign-types/stainless-letter/hero.jpg",
          }),
        ]}
      />
      <main>
        <Hero />
        <SignBasics slug="stainless-letter" />
        <WhatIsSection />
        <FinishSection />
        <MountingSection />
        <section id="simulator" aria-labelledby="stainless-simulator-heading" className="bg-primary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading dark id="stainless-simulator-heading" title="文字の大きさを選ぶと、すぐに金額がわかります" lead="ステンレス切文字の料金計算です。仕上げ・板の厚み・大きさを選んでみてください。" />
            <div className="mt-10 md:mt-12">
              <PriceSimulator />
            </div>
          </div>
        </section>
        <VsOthersSection />
        <SpecRangeSection />
        <CaseSection />
        <FaqSection />
        <EcSection {...STATIC_EC["stainless-letter"]} st="ステンレス切文字" slug="stainless-letter" />
        <RelatedSigns slugs={["karup-letter", "acrylic-sign", "channel-letter"]} className="bg-background" />
        <LpRelatedGuides signType="stainless-letter" className="bg-secondary" />
        <FinalCtaStainless />
      </main>
      <SiteFooter />
    </div>
  )
}

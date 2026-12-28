import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { signTypePath } from "@/lib/routes"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { EcSection } from "@/components/sign-type-lp/blocks"
import { STATIC_EC } from "@/data/sign-types/static-ec"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { Hero } from "@/components/sign-type-lp/acrylic/hero"
import { WhatIsSection } from "@/components/sign-type-lp/acrylic/what-is-section"
import { TypeComparison } from "@/components/sign-type-lp/acrylic/type-comparison"
import { PriceSimulator } from "@/components/sign-type-lp/acrylic/price-simulator"
import { SpecGuideSection } from "@/components/sign-type-lp/acrylic/spec-guide-section"
import { PriceList } from "@/components/sign-type-lp/acrylic/price-list"
import { VsPlateSection } from "@/components/sign-type-lp/acrylic/vs-plate-section"
import { IndustrySection } from "@/components/sign-type-lp/acrylic/industry-section"
import { VariationSection } from "@/components/sign-type-lp/acrylic/variation-section"
import { ConstructionSection } from "@/components/sign-type-lp/acrylic/construction-section"
import { FaqSection } from "@/components/sign-type-lp/acrylic/faq-section"
import { RelatedLinksSection } from "@/components/sign-type-lp/acrylic/related-links-section"
import { FinalCtaAcrylic } from "@/components/sign-type-lp/acrylic/final-cta-acrylic"
import { SignBasics } from "@/components/explain/sign-basics"
import { SectionHeading } from "@/components/site/section-heading"

export const metadata: Metadata = pageMetadata({
  title:
    "アクリル看板｜透明感・高級感のある店舗表札・会社看板のデザイン製作・全国施工｜店舗看板ナビ",
  description:
    "透明・白・黒のアクリル看板をデザイン・製作・全国施工まで対応。クリニック・サロン・オフィス・教室の入口サインや会社表札に。概算価格シミュレーターでサイズと仕様を選ぶだけですぐに目安価格がわかります。製作のみ・施工込みどちらもご相談可能。",
  path: signTypePath("acrylic-sign"),
  image: "/images/sign-types/acrylic-sign.jpg",
  imageAlt: "アクリル看板の施工例",
})

export default function AcrylicSignPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={[
          serviceLd({
            name: "アクリル看板の製作・全国施工",
            description: "透明・白・黒のアクリル看板をデザイン・製作・全国施工まで対応。製作のみのご依頼も歓迎。",
            path: signTypePath("acrylic-sign"),
            image: "/images/sign-types/acrylic-sign.jpg",
          }),
        ]}
      />
      <main>
        <Hero />
        <SignBasics slug="acrylic-sign" />
        <WhatIsSection />
        <TypeComparison />
        <section id="simulator" aria-labelledby="acrylic-simulator-heading" className="bg-primary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading dark id="acrylic-simulator-heading" title="大きさを選ぶと、すぐに金額がわかります" lead="アクリル看板の料金計算です。色・大きさ・付け方を選んでみてください。" />
            <div className="mt-10 md:mt-12">
              <PriceSimulator />
            </div>
          </div>
        </section>
        <SpecGuideSection />
        <PriceList />
        <VsPlateSection />
        <IndustrySection />
        <VariationSection />
        <ConstructionSection />
        <FaqSection />
        <EcSection {...STATIC_EC["acrylic-sign"]} st="アクリル看板" slug="acrylic-sign" className="bg-background" />
        <RelatedLinksSection />
        <LpRelatedGuides signType="acrylic-sign" className="bg-background" />
        <FinalCtaAcrylic />
      </main>
      <SiteFooter />
    </div>
  )
}

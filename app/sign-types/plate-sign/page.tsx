import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { signTypePath } from "@/lib/routes"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { SignBasics } from "@/components/explain/sign-basics"
import { EcSection } from "@/components/sign-type-lp/blocks"
import { STATIC_EC } from "@/data/sign-types/static-ec"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { Hero } from "@/components/sign-type-lp/hero"
import { WhatIsSection } from "@/components/sign-type-lp/what-is-section"
import { WorksGallery } from "@/components/sign-type-lp/works-gallery"
import { PriceSimulator } from "@/components/sign-type-lp/price-simulator"
import { PriceList } from "@/components/sign-type-lp/price-list"
import { SignComparison } from "@/components/sign-type-lp/comparison"
import ConstructionSection from "@/components/sign-type-lp/construction-section"
import PreparationSection from "@/components/sign-type-lp/preparation-section"
import FlowSection from "@/components/sign-type-lp/flow-section"
import FaqSection from "@/components/sign-type-lp/faq-section"
import RelatedLinksSection from "@/components/sign-type-lp/related-links-section"
import { FinalCtaSection } from "@/components/sign-type-lp/final-cta-section"
import { SectionHeading } from "@/components/site/section-heading"

export const metadata: Metadata = pageMetadata({
  title:
    "アルミ複合板プレート看板｜デザイン・製作・全国施工｜店舗看板ナビ",
  description:
    "アルミ複合板プレート看板のデザイン・製作・全国施工まで一気通貫で対応。年間7,000件超の製作実績。概算価格シミュレーターでサイズと仕様を選ぶだけですぐに目安価格がわかります。",
  path: signTypePath("plate-sign"),
  image: "/images/sign-types/plate-sign.jpg",
  imageAlt: "アルミ複合板プレート看板の施工例",
})

export default function PlateSignPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={[
          serviceLd({
            name: "プレート看板（アルミ複合板）の製作・全国施工",
            description: "アルミ複合板プレート看板のデザイン・製作・全国施工。製作のみのご依頼も歓迎。",
            path: signTypePath("plate-sign"),
            image: "/images/sign-types/plate-sign.jpg",
          }),
        ]}
      />
      <main>
        <Hero />
        <SignBasics slug="plate-sign" />

        <WhatIsSection />
        <WorksGallery />

        <section
          id="simulator"
          aria-labelledby="simulator-heading"
          className="bg-primary"
        >
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading dark id="simulator-heading" title="大きさを選ぶと、すぐに金額がわかります" lead="プレート看板の料金計算です。仕様を選び直すと、金額もその場で変わります。" />
            <div className="mt-10 md:mt-12">
              <PriceSimulator />
            </div>
          </div>
        </section>

        <PriceList />
        <SignComparison />
        <ConstructionSection />
        <PreparationSection />
        <FlowSection />
        <FaqSection />
        <EcSection {...STATIC_EC["plate-sign"]} st="プレート看板" slug="plate-sign" className="bg-background" />
        <RelatedLinksSection />
        <LpRelatedGuides signType="plate-sign" className="bg-background" />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </div>
  )
}

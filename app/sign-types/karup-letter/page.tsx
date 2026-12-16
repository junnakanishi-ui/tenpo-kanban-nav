import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, signTypePath } from "@/lib/routes"
import { JsonLd, breadcrumbLd, serviceLd } from "@/components/seo/json-ld"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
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
import { ContactChannels } from "@/components/site/contact-channels"

export const metadata: Metadata = pageMetadata({
  title: "カルプ文字（立体文字）｜デザイン・製作・全国施工｜店舗看板ナビ",
  description:
    "カルプ文字（立体文字）のデザイン・製作・全国施工まで対応。軽量でコスパが良く、店舗ファサード・オフィス受付・内装サインに人気。文字高・厚み・仕上げを選ぶだけで概算がわかる料金シミュレーター付き。製作のみ・施工込みどちらもご相談可能。",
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
          breadcrumbLd([
            { label: "ホーム", href: ROUTES.home },
            { label: "看板の種類", href: ROUTES.signTypes },
            { label: "カルプ文字", href: signTypePath("karup-letter") },
          ]),
        ]}
      />
      <main>
        <Hero />
        <WhatIsSection />
        <MaterialFinishSection />
        <section id="simulator" aria-labelledby="karup-simulator-heading" className="bg-primary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold tracking-widest text-accent">PRICE SIMULATOR</p>
              <h2
                id="karup-simulator-heading"
                className="mt-3 text-balance text-2xl font-black text-primary-foreground md:text-4xl"
              >
                カルプ文字 料金シミュレーション
              </h2>
              <p className="mt-4 leading-relaxed text-primary-foreground/70">
                色・文字高・厚み・仕上げを選ぶだけで、概算価格がすぐにわかります。
              </p>
            </div>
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
        <RelatedLinksSection />
        <FinalCtaKarup />
        <LpRelatedGuides signType="karup-letter" className="bg-muted/50" />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

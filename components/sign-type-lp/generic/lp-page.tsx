import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { SignBasics } from "@/components/explain/sign-basics"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { signTypePath } from "@/lib/routes"
import { LpHero } from "./hero"
import { LpGallery } from "./gallery"
import { LpWhatIs } from "./what-is"
import { LpVariations } from "./variations"
import { LpEstimateSection } from "./estimate-section"
import { LpPriceTable } from "./price-table"
import { LpPriceExamples } from "./price-examples"
import { LpMidCta } from "./mid-cta"
import { LpSpecGuide } from "./spec-guide"
import { LpCopyIdeas } from "./copy-ideas"
import { LpIndustries } from "./industries"
import { LpComparison } from "./comparison"
import { LpConstruction } from "./construction"
import { LpFlow } from "./flow"
import { LpFaq } from "./faq"
import { LpEcLinks } from "./ec-links"
import { LpRelated } from "./related"
import { LpFinalCta } from "./final-cta"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"

export function SignTypeLpPage({ lp }: { lp: SignTypeLP }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: `${lp.name}のデザイン・製作・施工`,
          description: lp.meta.description,
          path: signTypePath(lp.slug),
          image: lp.hero.image.src,
        })}
      />
      <main>
        <LpHero lp={lp} />
        <SignBasics slug={lp.slug} />
        <LpGallery lp={lp} />
        <LpWhatIs lp={lp} />
        <LpVariations lp={lp} />
        <LpEstimateSection lp={lp} />
        <LpPriceTable lp={lp} />
        <LpPriceExamples lp={lp} />
        <LpMidCta lp={lp} />
        <LpSpecGuide lp={lp} />
        <LpCopyIdeas lp={lp} />
        <LpIndustries lp={lp} />
        <LpComparison lp={lp} />
        <LpConstruction lp={lp} />
        <LpFlow />
        <LpFaq lp={lp} />
        <LpEcLinks lp={lp} />
        <LpRelated lp={lp} />
        <LpRelatedGuides signType={lp.slug} className={lp.ec ? "bg-secondary" : "bg-background"} />
        <LpFinalCta lp={lp} />
      </main>
      <SiteFooter />
    </div>
  )
}

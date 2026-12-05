import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"
import { QuickEstimate } from "./quick-estimate"

export function LpEstimateSection({ lp }: { lp: SignTypeLP }) {
  if (!lp.estimate) return null
  return (
    <section id="estimate" aria-labelledby="estimate-heading" className="bg-primary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading dark id="estimate-heading" eyebrow="PRICE SIMULATOR" title={lp.estimate.title} lead={lp.estimate.lead} />
        <div className="mt-10 md:mt-12">
          <QuickEstimate config={lp.estimate} slug={lp.slug} />
        </div>
      </div>
    </section>
  )
}

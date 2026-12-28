import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { CompareTable } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function LpComparison({ lp }: { lp: SignTypeLP }) {
  if (!lp.comparison) return null
  const { title, lead, headers, rows, conclusion } = lp.comparison

  return (
    <section id="comparison" aria-labelledby="comparison-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="comparison-heading" title={title} lead={lead} />
        <CompareTable className="mt-8 md:mt-10" headers={headers} rows={rows} />
        {conclusion && <p className="mt-7 max-w-4xl text-[17px] font-bold leading-[1.9] text-primary">{conclusion}</p>}
      </div>
    </section>
  )
}

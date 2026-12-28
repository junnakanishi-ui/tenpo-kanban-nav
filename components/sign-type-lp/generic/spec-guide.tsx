import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { PhotoRows } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function LpSpecGuide({ lp }: { lp: SignTypeLP }) {
  if (!lp.specGuide) return null
  const { title, lead, items } = lp.specGuide

  return (
    <section id="spec-guide" aria-labelledby="spec-guide-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="spec-guide-heading" title={title} lead={lead} />
        <PhotoRows
          className="mt-9 md:mt-12"
          items={items.map((i) => ({ id: i.id, title: i.title, text: i.description, image: i.image }))}
        />
      </div>
    </section>
  )
}

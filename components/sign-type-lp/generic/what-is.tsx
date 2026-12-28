import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function LpWhatIs({ lp }: { lp: SignTypeLP }) {
  const { title, lead, features, note } = lp.whatIs
  return (
    <section id="what-is" aria-labelledby="what-is-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="what-is-heading" title={title} lead={lead} />
        <PhotoColumns
          className="mt-8 md:mt-10"
          items={features.map((f) => ({ id: f.id, title: f.title, text: f.description, image: f.image }))}
        />
        {note && <p className="mt-8 border-l-4 border-accent pl-4 text-base leading-[1.85] text-foreground md:mt-10">{note}</p>}
      </div>
    </section>
  )
}

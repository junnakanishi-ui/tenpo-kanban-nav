import { KARUP_HEIGHT_NOTE, KARUP_WHAT_IS_FEATURES, KARUP_WHAT_IS_LEAD } from "@/data/sign-types/karup-letter"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function WhatIsSection() {
  return (
    <section id="what-is" aria-labelledby="what-is-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="what-is-heading" title="カルプ文字とは？" lead={KARUP_WHAT_IS_LEAD} />
        <PhotoColumns
          className="mt-8 md:mt-10"
          items={KARUP_WHAT_IS_FEATURES.map((f) => ({ id: f.id, title: f.title, text: f.description, image: { src: f.imagePath, alt: f.imageAlt } }))}
        />
        <p className="mt-8 border-l-4 border-accent pl-4 text-base leading-[1.85] text-foreground md:mt-10">{KARUP_HEIGHT_NOTE}</p>
      </div>
    </section>
  )
}

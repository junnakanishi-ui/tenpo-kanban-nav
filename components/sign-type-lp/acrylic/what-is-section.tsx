import { ACRYLIC_WHAT_IS_FEATURES, ACRYLIC_WHAT_IS_LEAD } from "@/data/sign-types/acrylic-sign"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function WhatIsSection() {
  return (
    <section id="what-is" aria-labelledby="what-is-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="what-is-heading" title="アクリル看板とは？" lead={ACRYLIC_WHAT_IS_LEAD} />
        <PhotoColumns
          className="mt-8 md:mt-10"
          items={ACRYLIC_WHAT_IS_FEATURES.map((f) => ({ id: f.id, title: f.title, text: f.description, image: { src: f.imagePath, alt: f.imageAlt } }))}
        />
      </div>
    </section>
  )
}

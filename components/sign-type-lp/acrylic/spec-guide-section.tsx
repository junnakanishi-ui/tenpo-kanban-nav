import { ACRYLIC_SPEC_GUIDE } from "@/data/sign-types/acrylic-sign"
import { PhotoRows } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function SpecGuideSection() {
  return (
    <section id="spec-guide" aria-labelledby="spec-guide-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="spec-guide-heading" title="仕上げと付け方の選び方" lead="ふちの仕上げと、壁への付け方で、見た目の高級感が変わります。" />
        <PhotoRows
          className="mt-9 md:mt-12"
          items={ACRYLIC_SPEC_GUIDE.map((i) => ({ id: i.id, title: i.title, text: i.description, image: { src: i.imagePath, alt: i.imageAlt } }))}
        />
      </div>
    </section>
  )
}

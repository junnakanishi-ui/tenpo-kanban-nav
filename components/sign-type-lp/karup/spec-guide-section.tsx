import { KARUP_SPEC_GUIDE } from "@/data/sign-types/karup-letter"
import { PhotoRows } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function SpecGuideSection() {
  return (
    <section id="spec-guide" aria-labelledby="spec-guide-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="spec-guide-heading" title="厚みと付け方の選び方" lead="厚みで影の出方が、付け方で跡の残り方が変わります。" />
        <PhotoRows
          className="mt-9 md:mt-12"
          items={KARUP_SPEC_GUIDE.map((i) => ({ id: i.id, title: i.title, text: i.description, image: { src: i.imagePath, alt: i.imageAlt } }))}
        />
      </div>
    </section>
  )
}

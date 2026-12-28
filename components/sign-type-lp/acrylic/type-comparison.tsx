import { ACRYLIC_TYPE_COMPARE } from "@/data/sign-types/acrylic-sign"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function TypeComparison() {
  return (
    <section id="type-comparison" aria-labelledby="type-comparison-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="type-comparison-heading" title="透明・白・黒、3つのアクリル看板" lead="板の色で、お店の印象がはっきり変わります。" />
        <PhotoColumns
          className="mt-8 md:mt-10"
          items={ACRYLIC_TYPE_COMPARE.map((t) => ({
            id: t.id,
            title: t.name,
            sub: t.catch,
            text: t.description,
            tags: t.recommendedFor,
            note: t.note,
            image: { src: t.imagePath, alt: t.imageAlt },
          }))}
        />
      </div>
    </section>
  )
}

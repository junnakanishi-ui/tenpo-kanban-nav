import { ACRYLIC_VARIATIONS } from "@/data/sign-types/acrylic-sign"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function VariationSection() {
  return (
    <section id="variations" aria-labelledby="variations-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="variations-heading" title="板を付けるだけではありません" lead="2枚重ね・切り文字・卓上・曲げ加工など、使い方に合わせて作れます。" />
        <PhotoColumns
          cols={2}
          className="mt-8 md:mt-10"
          items={ACRYLIC_VARIATIONS.map((v) => ({ id: v.id, title: v.title, text: v.description, image: { src: v.imagePath, alt: v.imageAlt } }))}
        />
      </div>
    </section>
  )
}

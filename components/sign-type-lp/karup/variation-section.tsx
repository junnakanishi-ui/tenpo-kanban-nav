import { KARUP_VARIATIONS } from "@/data/sign-types/karup-letter"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function VariationSection() {
  return (
    <section id="variations" aria-labelledby="variations-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="variations-heading" title="文字だけでなく、こんな形も" lead="ロゴマークや大きな文字、側面の色違いも作れます。特殊な形も、まずはご相談ください。" />
        <PhotoColumns
          cols={2}
          className="mt-8 md:mt-10"
          items={KARUP_VARIATIONS.map((v) => ({ id: v.id, title: v.title, text: v.description, image: { src: v.imagePath, alt: v.imageAlt } }))}
        />
      </div>
    </section>
  )
}

import { KARUP_INDUSTRIES } from "@/data/sign-types/karup-letter"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function IndustrySection() {
  return (
    <section id="by-industry" aria-labelledby="by-industry-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="by-industry-heading" title="業種別・カルプ文字の使い方" lead="自分のお店に近い使い方を探してみてください。" />
        <PhotoColumns
          swipe
          className="mt-8 md:mt-10"
          items={KARUP_INDUSTRIES.map((i) => ({ id: i.id, title: i.industry, sub: i.catch, text: i.description, image: { src: i.imagePath, alt: i.imageAlt } }))}
        />
      </div>
    </section>
  )
}

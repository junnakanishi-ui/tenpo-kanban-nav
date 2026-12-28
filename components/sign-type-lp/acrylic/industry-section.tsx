import { ACRYLIC_INDUSTRIES } from "@/data/sign-types/acrylic-sign"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function IndustrySection() {
  return (
    <section id="by-industry" aria-labelledby="by-industry-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="by-industry-heading" title="業種別・おすすめのアクリル看板" lead="同じアクリルでも、業種で似合う色が違います。" />
        <PhotoColumns
          swipe
          className="mt-8 md:mt-10"
          items={ACRYLIC_INDUSTRIES.map((i) => ({
            id: i.id,
            title: i.industry,
            sub: i.catch,
            badge: i.recommendedTypeLabel,
            text: i.description,
            image: { src: i.imagePath, alt: i.imageAlt },
          }))}
        />
      </div>
    </section>
  )
}

import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function LpIndustries({ lp }: { lp: SignTypeLP }) {
  if (!lp.industries) return null
  const { title, lead, items } = lp.industries

  return (
    <section id="by-industry" aria-labelledby="by-industry-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="by-industry-heading" title={title} lead={lead} />
        <PhotoColumns
          swipe
          className="mt-8 md:mt-10"
          items={items.map((i) => ({
            id: i.id,
            title: i.industry,
            sub: i.catch,
            text: i.description,
            image: i.image,
            href: i.href,
            linkLabel: "この業種の看板を見る",
          }))}
        />
      </div>
    </section>
  )
}

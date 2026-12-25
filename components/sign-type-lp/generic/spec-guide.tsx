import Image from "next/image"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"

export function LpSpecGuide({ lp }: { lp: SignTypeLP }) {
  if (!lp.specGuide) return null
  const { title, lead, items } = lp.specGuide

  return (
    <section id="spec-guide" aria-labelledby="spec-guide-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="spec-guide-heading" eyebrow="SPEC GUIDE" title={title} lead={lead} />
        <ul className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
              <div className="relative aspect-[16/10]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="px-5 py-5">
                <h3 className="text-lg font-black text-primary"><Jp>{item.title}</Jp></h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

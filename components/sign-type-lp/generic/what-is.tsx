import Image from "next/image"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"

export function LpWhatIs({ lp }: { lp: SignTypeLP }) {
  const { title, lead, features, note } = lp.whatIs
  return (
    <section id="what-is" aria-labelledby="what-is-heading" className="bg-muted/50">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="what-is-heading" eyebrow="WHAT IS" title={title} lead={lead} />

        <ul className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
          {features.map((feature) => (
            <li
              key={feature.id}
              className="overflow-hidden rounded-2xl bg-card ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <div className="px-5 py-5">
                <h3 className="text-lg font-black text-primary"><Jp>{feature.title}</Jp></h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>

        {note && (
          <p className="mt-8 rounded-xl bg-card p-4 text-sm leading-relaxed text-muted-foreground ring-1 ring-border">
            {note}
          </p>
        )}
      </div>
    </section>
  )
}

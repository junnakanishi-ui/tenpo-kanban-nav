import Image from "next/image"
import { Check } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"

export function LpVariations({ lp }: { lp: SignTypeLP }) {
  if (!lp.variations) return null
  const { title, lead, items } = lp.variations

  return (
    <section id="variations" aria-labelledby="variations-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="variations-heading" eyebrow="TYPES" title={title} lead={lead} />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
          {items.map((v) => (
            <li key={v.id} className="flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border">
              <div className="relative aspect-[4/3]">
                <Image
                  src={v.image.src}
                  alt={v.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                {v.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground shadow">
                    {v.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-black text-primary"><Jp>{v.name}</Jp></h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
                {v.bullets && v.bullets.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {v.bullets.map((b) => (
                      <li key={b} className="flex gap-1.5 text-xs leading-relaxed text-muted-foreground">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {v.priceHint && (
                  <p className="mt-auto pt-4 text-sm font-bold text-primary">{v.priceHint}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import Image from "next/image"
import { Check } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "@/components/site/section-heading"
import { Jp, jp } from "@/components/site/jp"

export function LpVariations({ lp }: { lp: SignTypeLP }) {
  if (!lp.variations) return null
  const { title, lead, items } = lp.variations

  return (
    <section id="variations" aria-labelledby="variations-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="variations-heading" title={title} lead={lead} />

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-6">
          {items.map((v) => (
            <li key={v.id} className="flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border">
              <div className="relative aspect-[4/3]">
                <Image
                  src={v.image.src}
                  alt={v.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                {v.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[15px] font-bold text-accent-foreground">
                    {v.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="text-xl font-black leading-snug text-primary"><Jp>{v.name}</Jp></h3>
                <p className="mt-2.5 text-base leading-[1.8] text-foreground">{v.description}</p>
                {v.bullets && v.bullets.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {v.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-base leading-[1.7] text-foreground">
                        <Check className="mt-1 h-[18px] w-[18px] shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {v.priceHint && (
                  <p className="jp mt-auto pt-4 text-lg font-black leading-snug text-primary">
                    {v.priceHint.split("／").map((p) => (
                      <span key={p} className="block">
                        {jp(p)}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

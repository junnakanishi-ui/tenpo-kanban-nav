import Image from "next/image"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"

export function LpGallery({ lp }: { lp: SignTypeLP }) {
  if (!lp.gallery) return null
  const { title, lead, items } = lp.gallery

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="gallery-heading" eyebrow="IDEA GALLERY" title={title} lead={lead} />

        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-3 md:gap-5">
          {items.map((item, i) => {
            const isLead = i === 0
            return (
              <li
                key={item.src}
                className={`group relative overflow-hidden rounded-2xl bg-muted ring-1 ring-border ${
                  isLead ? "col-span-2 md:row-span-2" : ""
                }`}
              >
                <div className={`relative ${isLead ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[360px]" : "aspect-[4/3]"}`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes={isLead ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-10 md:p-4">
                  {item.tag && (
                    <span className="inline-block rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                      {item.tag}
                    </span>
                  )}
                  <p className={`mt-1 font-bold leading-snug text-white ${isLead ? "text-sm md:text-base" : "text-xs md:text-sm"}`}>
                    {item.caption}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="mt-8 text-center text-sm leading-relaxed text-muted-foreground">
          気になる写真があれば「この雰囲気で」とお伝えください。似たテイストでデザインをご提案します。
        </p>
      </div>
    </section>
  )
}

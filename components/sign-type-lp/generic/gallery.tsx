import Image from "next/image"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "@/components/site/section-heading"

export function LpGallery({ lp }: { lp: SignTypeLP }) {
  if (!lp.gallery) return null
  const { title, lead, items } = lp.gallery

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="gallery-heading" title={title} lead={lead} />

        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-5">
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
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-3 pt-12 md:p-4 md:pt-14">
                  {item.tag && (
                    <span className="inline-block rounded bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">
                      {item.tag}
                    </span>
                  )}
                  <p className={`mt-1 font-bold leading-snug text-white ${isLead ? "text-[17px] md:text-xl" : "text-[15px] md:text-base"}`}>
                    {item.caption}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="mt-7 text-base font-bold leading-[1.85] text-primary md:text-[17px]">
          気になる写真があれば「この雰囲気で」とお伝えください。似た感じのデザインをご提案します。
        </p>
      </div>
    </section>
  )
}

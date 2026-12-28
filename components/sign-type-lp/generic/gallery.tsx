import Image from "next/image"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { MOSAIC, mosaicItem } from "@/lib/card-grid"
import { SectionHeading } from "@/components/site/section-heading"
import { jp } from "@/components/site/jp"

type Item = NonNullable<SignTypeLP["gallery"]>["items"][number]

function Tag({ children }: { children: string }) {
  return <span className="inline-block rounded-md bg-accent px-2 py-0.5 text-[14px] font-bold leading-normal text-accent-foreground md:text-[15px]">{children}</span>
}

/** 写真に文字を重ねると小さい写真ほど隠れてしまうので、重ねるのは先頭の大きな1枚だけにする */
function Shot({ item, sizes }: { item: Item; sizes: string }) {
  return (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
        <Image src={item.src} alt={item.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes={sizes} />
        {item.tag && (
          <span className="absolute left-2 top-2 md:left-3 md:top-3">
            <Tag>{item.tag}</Tag>
          </span>
        )}
      </div>
      <p className="jp mt-2.5 text-[15px] font-bold leading-[1.65] text-primary md:text-base">{jp(item.caption)}</p>
    </>
  )
}

export function LpGallery({ lp }: { lp: SignTypeLP }) {
  if (!lp.gallery) return null
  const { title, lead, items } = lp.gallery
  // 9枚（3の倍数）なら先頭を特大に。それ以外は、最後の行が余らない大小の組み合わせにする
  const hasLead = items.length % 3 === 0

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="gallery-heading" title={title} lead={lead} />

        <ul className={hasLead ? "mt-8 grid grid-cols-2 gap-x-3 gap-y-6 md:mt-10 md:grid-cols-3 md:gap-x-5 md:gap-y-8" : `mt-8 md:mt-10 ${MOSAIC} !gap-y-6 md:!gap-y-8`}>
          {items.map((item, i) =>
            hasLead && i === 0 ? (
              <li key={item.src} className="group relative col-span-2 overflow-hidden rounded-2xl bg-muted md:row-span-2 md:rounded-3xl">
                <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[360px]">
                  <Image src={item.src} alt={item.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 66vw, 100vw" />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 pt-14 md:p-6 md:pt-20">
                  {item.tag && <Tag>{item.tag}</Tag>}
                  <p className="jp mt-1.5 text-[17px] font-bold leading-snug text-white md:text-xl">{jp(item.caption)}</p>
                </div>
              </li>
            ) : (
              <li key={item.src} className={`group ${hasLead ? "" : mosaicItem(i, items.length)}`.trim()}>
                <Shot item={item} sizes="(min-width: 768px) 48vw, 50vw" />
              </li>
            ),
          )}
        </ul>

        <p className="mt-9 text-base font-bold leading-[1.85] text-primary md:text-[17px]">
          気になる写真があれば「この雰囲気で」とお伝えください。似た感じのデザインをご提案します。
        </p>
      </div>
    </section>
  )
}

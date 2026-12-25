import Image from "next/image"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"

export function LpPriceExamples({ lp }: { lp: SignTypeLP }) {
  if (!lp.priceExamples) return null
  const { title, lead, items } = lp.priceExamples

  return (
    <section id="price-examples" aria-labelledby="price-examples-heading" className="bg-muted/50">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="price-examples-heading" eyebrow="PRICE EXAMPLES" title={title} lead={lead} />

        <ul className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
          {items.map((ex) => (
            <li key={ex.id} className="flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border">
              {ex.image && (
                <div className="relative aspect-[16/10]">
                  <Image
                    src={ex.image.src}
                    alt={ex.image.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5 md:p-6">
                {ex.tags && ex.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {ex.tags.map((t) => (
                      <span key={t} className="rounded bg-secondary px-2 py-0.5 text-[12px] font-bold text-primary">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <h3 className="mt-2 text-lg font-black text-primary"><Jp>{ex.title}</Jp></h3>
                <p className="mt-1 text-sm text-muted-foreground">{ex.spec}</p>
                <dl className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">製作費</dt>
                    <dd className="font-bold text-primary">{ex.production}</dd>
                  </div>
                  {ex.install && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted-foreground">施工費</dt>
                      <dd className="font-bold text-primary">{ex.install}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-auto pt-4">
                  <div className="rounded-xl bg-secondary px-4 py-3">
                    <p className="text-[12px] font-bold text-muted-foreground">合計目安（税込）</p>
                    <p className="text-2xl font-black text-primary">{ex.total}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          ※サイズ・仕様・設置環境により変動する目安です。正式なお見積もりは無料ですのでお気軽にご依頼ください。
        </p>
      </div>
    </section>
  )
}

import Image from "next/image"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "@/components/site/section-heading"
import { Jp, jp } from "@/components/site/jp"

/** 「約46,000円（送料別）」のただし書きを、金額とは別の小さい文字にする */
function Total({ text }: { text: string }) {
  const [amount, note] = text.replace(/）$/, "").split("（")
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 text-2xl font-black text-primary">
      {amount}
      {note ? <span className="text-[15px] font-bold">{note}</span> : null}
    </p>
  )
}

export function LpPriceExamples({ lp }: { lp: SignTypeLP }) {
  if (!lp.priceExamples) return null
  const { title, lead, items } = lp.priceExamples

  return (
    <section id="price-examples" aria-labelledby="price-examples-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="price-examples-heading" title={title} lead={lead} />

        <ul className="swipe mt-8 grid gap-5 md:mt-10 md:grid-cols-3 md:gap-6">
          {items.map((ex) => (
            <li key={ex.id} className="flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border">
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
                      <span key={t} className="rounded bg-secondary px-2 py-0.5 text-[15px] font-bold text-primary">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <h3 className="mt-3 text-xl font-black leading-snug text-primary"><Jp>{ex.title}</Jp></h3>
                <p className="mt-2 text-base leading-[1.75] text-foreground">{ex.spec}</p>
                <dl className="mt-4 space-y-2 border-t border-border pt-4 text-base">
                  {/* 幅が足りないときは、金額の途中で折らずに金額ごと次の行へ送る */}
                  <div className="flex flex-wrap justify-between gap-x-3">
                    <dt className="shrink-0 text-foreground">製作費</dt>
                    <dd className="jp ml-auto text-right font-bold text-primary">{jp(ex.production)}</dd>
                  </div>
                  {ex.install && (
                    <div className="flex flex-wrap justify-between gap-x-3">
                      <dt className="shrink-0 text-foreground">{ex.installLabel ?? "取り付け費"}</dt>
                      <dd className="jp ml-auto text-right font-bold text-primary">{jp(ex.install)}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-auto pt-4">
                  <div className="rounded-xl bg-secondary px-4 py-3">
                    <p className="text-[15px] font-bold text-foreground">合計の目安（税込）</p>
                    <Total text={ex.total} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base leading-[1.85] text-foreground">
          大きさ・仕様・付ける場所で変わります。写真を送っていただければ、お店に合わせた金額を無料でお出しします。
        </p>
      </div>
    </section>
  )
}

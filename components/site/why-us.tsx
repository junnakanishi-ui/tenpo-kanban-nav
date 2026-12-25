import Image from "next/image"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

const reasons: { img: VisualSlotId; title: string; desc: string }[] = [
  {
    img: "home-why-compare",
    title: "11種類の看板を中立に比較",
    desc: "特定の素材を売りたいわけではないから、業種・立地に合った看板を中立的に提案できます。",
  },
  {
    img: "home-why-national",
    title: "全国対応・47都道府県",
    desc: "全国の協力施工店ネットワークで、北海道から沖縄まで施工込みのご相談が可能です。",
  },
  {
    img: "home-why-beginner",
    title: "看板はじめての方に最適化",
    desc: "専門用語ゼロの説明と、写真1枚から始まる相談フロー。やり取りはチャット・メール・電話どれでもOK。",
  },
  {
    img: "home-why-estimate",
    title: "見積もり前に概算がわかる",
    desc: "サイト上のシミュレーターと診断で、相見積もり前に相場を掴めます。",
  },
]

export function WhyUs() {
  return (
    <section aria-labelledby="why-heading">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">WHY US</p>
          <h2 id="why-heading" className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            <Jp>店舗看板ナビが選ばれる理由</Jp>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-foreground">
            看板は数年使うもの。だから、はじめての方にこそ「失敗しないナビゲーション」が必要だと考えています。
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          {reasons.map((r, i) => {
            const img = visual(r.img)
            return (
              <li
                key={r.title}
                className="grid overflow-hidden rounded-3xl bg-card ring-1 ring-border sm:grid-cols-5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted sm:col-span-2 sm:aspect-auto sm:min-h-[240px]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 20vw, (min-width: 640px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-3 md:p-7 lg:p-8">
                  <p className="text-xs font-bold tracking-widest text-accent">REASON 0{i + 1}</p>
                  <h3 className="mt-1 text-lg font-bold text-primary md:text-xl"><Jp>{r.title}</Jp></h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground md:text-base">{r.desc}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

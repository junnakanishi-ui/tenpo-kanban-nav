import Image from "next/image"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

type Item = {
  mistake: string
  solution: string
  /** 写真に重ねる「解決するとこうなる」の一言 */
  caption: string
  img: VisualSlotId
  emphasized?: boolean
}

const items: Item[] = [
  {
    mistake: "サイズが小さすぎて遠くから見えない",
    solution: "通行動線・速度・距離を考慮した適正サイズを最初に算出します。",
    caption: "遠くからでも読める大きさ・高さに",
    img: "home-mistake-size",
    emphasized: true,
  },
  {
    mistake: "業種に合わないデザインで集客できない",
    solution: "業種別の事例から、ターゲット顧客に届くトーンを提案します。",
    caption: "業種とお客様に合わせたデザインに",
    img: "home-mistake-design",
  },
  {
    mistake: "屋外用でない素材を使い1〜2年で色あせ",
    solution: "屋外耐候・防水素材を標準採用。設置場所に合わせて選定します。",
    caption: "屋外用の耐候素材で製作",
    img: "home-mistake-material",
  },
  {
    mistake: "施工後に追加費用が発生してしまう",
    solution: "現地調査または写真確認の段階で、追加費用の有無を明示します。",
    caption: "取付位置と費用を、施工前に確認",
    img: "home-mistake-cost",
    emphasized: true,
  },
  {
    mistake: "夜間の集客を考えず昼間しか見えない看板に",
    solution: "電飾・LEDの要否を、立地と営業時間から逆算して提案します。",
    caption: "夜も店の存在が伝わる電飾看板に",
    img: "home-mistake-night",
  },
  {
    mistake: "管理規約・条例違反で再設置に",
    solution: "屋外広告物条例・物件規約を確認し、適合する仕様で設計します。",
    caption: "条例・規約に合った大きさと位置で設置",
    img: "home-mistake-rules",
  },
]

export function CommonMistakes() {
  return (
    <section aria-labelledby="mistakes-heading" className="bg-secondary/60">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">PITFALLS</p>
          <h2 id="mistakes-heading" className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            <Jp>よくある失敗と解決策</Jp>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            はじめての看板選びで起こりがちな「あるある」と、その回避策をまとめました。
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isDark = item.emphasized
            const img = visual(item.img)
            return (
              <li
                key={item.img}
                className={`flex flex-col overflow-hidden rounded-3xl ${
                  isDark
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10"
                    : "bg-card text-foreground ring-1 ring-border"
                }`}
              >
                <figure className="relative aspect-[16/9] overflow-hidden bg-muted sm:aspect-[3/2]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[12px] font-black tracking-wider text-accent-foreground">
                    SOLUTION {String(idx + 1).padStart(2, "0")}
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-4 pb-3 pt-10 text-sm font-bold text-white">
                    {item.caption}
                  </figcaption>
                </figure>

                <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                  <div>
                    <p
                      className={`flex items-center gap-2 text-[12px] font-bold tracking-widest ${
                        isDark ? "text-accent" : "text-red-700"
                      }`}
                    >
                      <span
                        className={`rounded px-1.5 py-0.5 text-[12px] font-black ${
                          isDark ? "bg-accent/20" : "bg-destructive/10"
                        }`}
                      >
                        NG
                      </span>
                      よくある失敗
                    </p>
                    <p className={`mt-1.5 text-base font-bold leading-snug md:text-lg ${isDark ? "" : "text-primary"}`}>
                      {item.mistake}
                    </p>
                  </div>
                  <div className={`mt-auto rounded-2xl p-4 ${isDark ? "bg-primary-foreground/10" : "bg-secondary"}`}>
                    <p
                      className={`flex items-center gap-2 text-[12px] font-bold tracking-widest ${
                        isDark ? "text-accent" : "text-primary"
                      }`}
                    >
                      <span
                        className={`rounded px-1.5 py-0.5 text-[12px] font-black ${
                          isDark ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
                        }`}
                      >
                        OK
                      </span>
                      店舗看板ナビの解決策
                    </p>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed md:text-base ${
                        isDark ? "text-primary-foreground/90" : "text-foreground"
                      }`}
                    >
                      {item.solution}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

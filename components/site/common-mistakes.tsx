import Image from "next/image"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

const items: { mistake: string; solution: string; img: VisualSlotId }[] = [
  {
    mistake: "小さすぎて、遠くから読めない",
    solution: "見る人との距離から、文字の大きさを先に決めます。通りの反対側から読ませたいなら、文字の高さは10cm以上が目安です。",
    img: "home-mistake-size",
  },
  {
    mistake: "おしゃれだけど、何の店かわからない",
    solution: "店名のそばに「カフェ」「整体」のひとことを。はじめて通る人にも伝わる言葉と並べ方をご提案します。",
    img: "home-mistake-design",
  },
  {
    mistake: "1〜2年で色あせて、はがれてきた",
    solution: "室内用の素材を外で使うと、早く傷みます。日当たりと雨のかかり方に合わせて、屋外用の素材を選びます。",
    img: "home-mistake-material",
  },
  {
    mistake: "あとから追加の費用を請求された",
    solution: "高い場所の作業や電気工事がいるかどうかは、写真の段階でわかります。必要な費用は、作る前にすべてお見せします。",
    img: "home-mistake-cost",
  },
  {
    mistake: "夜になると、まったく見えない",
    solution: "夜も営業するなら、光る看板か、上から照らすライトを。いまの看板にライトを足すだけで済むこともあります。",
    img: "home-mistake-night",
  },
  {
    mistake: "決まりに合わず、付け直しになった",
    solution: "地域の条例と建物の決まりを、作る前に確認します。大きさや色の制限も、先にお伝えします。",
    img: "home-mistake-rules",
  },
]

/** よくある失敗と、その防ぎ方。スマホは横にめくる */
export function CommonMistakes() {
  return (
    <section aria-labelledby="mistakes-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="mistakes-heading"
          title="先に知っておけば防げる、よくある失敗"
          lead="看板の失敗は、だいたいこの6つです。作り始める前に、いっしょに確認します。"
        />
        <ul className="swipe mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
          {items.map((item) => {
            const img = visual(item.img)
            return (
              <li key={item.img}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1280px) 390px, (min-width: 640px) 48vw, 80vw" className="object-cover" />
                </div>
                <h3 className="mt-4 text-lg font-black leading-snug text-primary md:text-[1.375rem]">
                  <Jp>{item.mistake}</Jp>
                </h3>
                <p className="mt-2 text-base leading-[1.85] text-foreground">
                  <span className="font-black text-accent">防ぐには、</span>
                  {item.solution}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

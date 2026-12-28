import { visual } from "@/lib/visual"
import { SIGN_COMPARISON_SEGMENTS, SIGN_COMPARISON_TABLE, type SegmentCardData } from "@/data/sign-types/plate-sign"
import { CompareTable, PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

/** 比較の写真。プレート看板はページ内の他の写真と重ならないよう画像スロットを使う */
const SEGMENT_IMAGES: Record<SegmentCardData["id"], { src: string; alt: string }> = {
  plate: visual("lp-plate-compare-plate"),
  acrylic: { src: "/images/sign-types/acrylic-sign/hero/hero-main.jpg", alt: "クリニック入口の外壁に取り付けた透明アクリル看板" },
  culp: { src: "/images/sign-types/karup-letter/hero/hero-main.jpg", alt: "店舗の外壁に取り付けた白いカルプ文字（LINO）" },
  stainless: { src: "/images/sign-types/stainless-letter/hero.jpg", alt: "黒い外壁に取り付けたステンレス切文字（STUDIO）" },
}

/** プレート看板が一番向いている項目にだけ印を付ける */
const rows = SIGN_COMPARISON_TABLE.map((r) => ({
  axis: r.category,
  values: [r.plate, r.acrylic, r.culp, r.stainless],
  winner: r.plateRank === "best" ? 0 : null,
}))

export function SignComparison() {
  return (
    <section id="comparison" aria-labelledby="comparison-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="comparison-heading"
          title="ほかの看板と、どう違う？"
          lead="「プレート看板で本当に合ってる？」と気になった方へ。見た目の近い4種類を、写真でくらべてみてください。"
        />
        <PhotoColumns
          cols={2}
          className="mt-8 md:mt-10"
          items={SIGN_COMPARISON_SEGMENTS.map((s) => ({
            id: s.id,
            title: s.title,
            sub: `${s.signName}　${s.priceLabel}`,
            badge: s.isFeatured ? "いま見ている看板" : undefined,
            text: `${s.features.join("。")}。`,
            image: SEGMENT_IMAGES[s.id],
            href: s.href,
            linkLabel: `${s.signName}を見る`,
          }))}
        />

        <h3 className="mt-14 text-[1.375rem] font-black leading-snug text-primary md:mt-20 md:text-[1.75rem]">
          <Jp>もっとくわしく、項目ごとにくらべる</Jp>
        </h3>
        <CompareTable className="mt-6" headers={["プレート看板", "アクリル看板", "カルプ文字", "ステンレス切文字"]} rows={rows} />

        <dl className="mt-10 grid gap-x-10 gap-y-7 md:mt-12 md:grid-cols-2">
          <div className="border-t-4 border-accent pt-4">
            <dt className="text-xl font-black leading-snug text-primary">
              <Jp>まよったら、プレート看板から</Jp>
            </dt>
            <dd className="mt-2 text-base leading-[1.85] text-foreground">
              大きさもデザインも自由で、費用も抑えられるので、初めての方でも失敗しにくい看板です。「もっと高級感がほしい」「立体にしたい」と感じたら、ほかの看板に広げていくのがおすすめです。4種類とも当社で作れます。
            </dd>
          </div>
          <div className="border-t-4 border-primary/20 pt-4">
            <dt className="text-xl font-black leading-snug text-primary">
              <Jp>とても大きな看板も、プレートで作れます</Jp>
            </dt>
            <dd className="mt-2 text-base leading-[1.85] text-foreground">
              1枚の板は最大4880×1220mmまでですが、何枚かを並べて1枚に見せる「分割看板」にすれば、もっと大きくできます。すき間なく並べるので、少し離れると継ぎ目はほとんど分かりません。ビルの壁や工場の社名看板にも向いています。
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

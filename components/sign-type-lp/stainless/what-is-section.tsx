import { visual } from "@/lib/visual"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

const FEATURES = [
  {
    id: "premium",
    title: "圧倒的な高級感・重厚感",
    description:
      "金属ならではの重厚な質感が、お店の正面からオフィスの中まで“格”を上げます。鏡面やチタンゴールドなど、仕上げで印象を自在にコントロールできます。",
    slot: "lp-stainless-whatis-premium",
  },
  {
    id: "weather",
    title: "屋外でもさびにくく長寿命",
    description:
      "SUS304は耐食性・耐熱性・強度に優れたステンレス。雨風や紫外線にも強く、屋外の社名サインや店舗看板として長期間美しさを保てます。",
    slot: "lp-stainless-whatis-weather",
  },
  {
    id: "maintenance",
    title: "汚れに強くメンテが簡単",
    description:
      "ヘアラインや鏡面はアルコール拭き、塗装やチタンゴールドは空拭きで手入れできます。金属なので、年数がたっても傷みにくいのが特長です。",
    slot: "lp-stainless-whatis-maintenance",
  },
  {
    id: "versatile",
    title: "屋外サインにも内装ロゴにも",
    description:
      "ボルト出しで屋外の大型サインに、両面テープ式でオフィス内装のロゴ掲示に。設置場所や用途に合わせて最適な取付方法を選べます。",
    slot: "lp-stainless-whatis-versatile",
  },
] as const

export function WhatIsSection() {
  return (
    <section id="what-is" aria-labelledby="what-is-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="what-is-heading"
          title="ステンレス切文字とは？"
          lead="ステンレス（SUS304）の板をレーザーで切り抜いて、文字やロゴの形にした金属の看板です。SUS304は「さびにくい」ことで知られる金属で、屋外でも長くきれいなまま使えます。板の厚みは3mmと5mm。金属ならではの重みのある質感が、お店の入口からオフィスの受付まで、場所の印象をぐっと引き上げます。"
        />
        <PhotoColumns
          cols={2}
          className="mt-8 md:mt-10"
          items={FEATURES.map((f) => ({ id: f.id, title: f.title, text: f.description, image: visual(f.slot) }))}
        />
      </div>
    </section>
  )
}

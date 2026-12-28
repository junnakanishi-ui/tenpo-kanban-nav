"use client"

import { DESIGN_FEE, DESIGN_OPTIONS, type DesignChoiceValue } from "@/data/pricing-rules"
import { extraFee, PhotoOptions, Step, type PhotoOption } from "./ui"

export type DesignState = { value: DesignChoiceValue; cost: number }

const OPTIONS: PhotoOption<DesignChoiceValue>[] = [
  { value: "入稿データあり", label: "データがある", text: "ロゴやチラシのデータ（AI・PDF・写真など）", image: { src: "/images/sign-types/plate-sign/flow/flow-04-design.jpg", alt: "パソコンの画面に出した看板のデザインデータ" } },
  {
    value: "デザイン作成を依頼",
    label: "デザインもお願いする",
    text: "手書きのメモや名刺があれば作れます",
    extra: extraFee(DESIGN_FEE, true),
    image: { src: "/images/sign-types/plate-sign/preparation/scene-03-design-memo.jpg", alt: "紙に手書きした看板のイメージと、スマホに写した参考写真" },
  },
]

/** 看板のデザインを、自分で用意するか頼むか（4種類の料金計算で共通） */
export function DesignStep({ value, onChange }: { value: DesignState; onChange: (v: DesignState) => void }) {
  return (
    <Step title="デザインはどうしますか？" lead="データがなくても大丈夫です。看板に入れたい言葉だけ決まっていれば進められます。">
      <PhotoOptions
        name="design"
        legend="デザインの用意"
        cols={2}
        options={OPTIONS}
        value={value.value}
        onChange={(v) => onChange({ value: v, cost: DESIGN_OPTIONS.find((o) => o.value === v)?.cost ?? 0 })}
      />
    </Step>
  )
}

import type { EstimateOption, EstimateStep } from "./lp-types"

/** 料金計算の「デザインはどうしますか？」。ページごとに違うのは、頼むときの内容と金額だけ */
export function designStep(asks: readonly { id: string; label: string; desc?: string; price: number }[]): EstimateStep {
  const options: EstimateOption[] = [
    { id: "have", group: "have", label: "データがある", price: 0 },
    ...asks.map((a) => ({ ...a, group: "ask" })),
  ]
  return {
    id: "design",
    name: "デザイン",
    title: "デザインはどうしますか？",
    help: "データがなくても大丈夫です。看板に入れたい言葉だけ決まっていれば進められます。",
    mode: "extra",
    perOrder: true,
    defaultId: "have",
    groups: [
      {
        id: "have",
        label: "データがある",
        text: "ロゴやチラシのデータ（AI・PDF・写真など）",
        image: { src: "/images/sign-types/plate-sign/flow/flow-04-design.jpg", alt: "パソコンの画面に出した看板のデザインデータ" },
      },
      {
        id: "ask",
        label: "デザインもお願いする",
        short: "お願いする",
        text: "手書きのメモや名刺があれば作れます",
        image: { src: "/images/sign-types/plate-sign/preparation/scene-03-design-memo.jpg", alt: "紙に手書きした看板のイメージと、スマホに写した参考写真" },
      },
    ],
    options,
  }
}

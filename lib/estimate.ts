import type { EstimateConfig, EstimateOption, EstimateStep } from "@/data/sign-types/lp-types"

/** 手順の id → 選んだ選択肢の id */
export type EstimateSelection = Record<string, string>

const round10 = (n: number) => Math.round(n / 10) * 10

/** いま有効な選択肢。auto の手順は、ほかの選択と数から決める */
export function pickOption(config: EstimateConfig, step: EstimateStep, sel: EstimateSelection, qty: number): EstimateOption {
  let id = sel[step.id]
  if (step.auto) {
    const { off, byQty } = step.auto
    id = off && sel[off.step] === off.option ? off.use : (byQty.find((r) => qty <= r.upTo) ?? byQty[byQty.length - 1]).use
  }
  return step.options.find((o) => o.id === id) ?? step.options[0]
}

/** 製作費の目安（税込）。取り付け費は含まない。係数を掛けたときだけ10円単位に丸める（そのままの単価は価格表と同じ金額で出す） */
export function calcProduction(config: EstimateConfig, sel: EstimateSelection, qty: number): number {
  let base = 0
  let factor = 1
  let perUnit = 0
  let perOrder = 0
  for (const step of config.steps) {
    const o = pickOption(config, step, sel, qty)
    if (step.mode === "base") base += o.price ?? 0
    else {
      factor *= o.factor ?? 1
      if (step.perOrder) perOrder += o.price ?? 0
      else perUnit += o.price ?? 0
    }
  }
  const total = (base * factor + perUnit) * qty + perOrder
  return factor === 1 ? total : round10(total)
}

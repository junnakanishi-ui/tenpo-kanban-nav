import { PRICE_LIST } from "@/data/simulators/plate-sign"
import { INSTALL_FEE_DEFAULT, INSTALL_FEE_TWO, toTaxIncluded } from "@/data/pricing-rules"

export type SimulatorInput = {
  width: number
  height: number
  qty: number
  designCost: number
  lightCost: number
  finishCost: number
}

export type SimulatorResult = {
  baseUnitPrice: number
  onlyTotalInTax: number
  installTotalInTax: number
  installFee: number
  installWorkerLabel: string
}

export function calcSimulator(input: SimulatorInput): SimulatorResult {
  const long = Math.max(input.width, input.height)
  const short = Math.min(input.width, input.height)

  let baseUnit = 0
  const valid = PRICE_LIST.filter((p) => p.w >= long && p.h >= short)
  if (valid.length > 0) {
    // 「入るいちばん小さい板」の値段にする。価格表・通販の商品ページと同じ金額になる
    const sorted = [...valid].sort((a, b) => a.w * a.h - b.w * b.h)
    baseUnit = sorted[0].price
  } else {
    const area = (long / 1000) * (short / 1000)
    baseUnit = Math.round(area * 9000)
  }

  const oneSheet = baseUnit + input.finishCost
  const subTotal = oneSheet * input.qty
  const baseEx = subTotal + input.designCost + input.lightCost

  const onlyTotalInTax = toTaxIncluded(baseEx)

  const installInfo = calcInstallCost(input.width, input.height)
  const installEx = baseEx + installInfo.cost
  const installTotalInTax = toTaxIncluded(installEx)

  return {
    baseUnitPrice: baseUnit,
    onlyTotalInTax,
    installTotalInTax,
    installFee: installInfo.cost,
    installWorkerLabel: installInfo.label,
  }
}

/** 横182×縦91cm（定番の板1枚）までは職人1名、それより大きいと2名 */
function calcInstallCost(w: number, h: number): { cost: number; label: string } {
  const long = Math.max(w, h)
  const short = Math.min(w, h)
  if ((long <= 1820 && short <= 910) || (long <= 1500 && short <= 1000)) {
    return { cost: INSTALL_FEE_DEFAULT, label: "職人1名" }
  }
  if (long <= 2500 && short <= 1500) {
    return { cost: INSTALL_FEE_TWO, label: "職人2名" }
  }
  return { cost: INSTALL_FEE_TWO, label: "職人2名〜" }
}

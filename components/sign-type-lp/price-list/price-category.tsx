import type { ReactNode } from "react"
import type { PriceListCategoryConfig } from "@/data/sign-types/plate-sign"
import { Jp } from "@/components/site/jp"
import { calcSimulator } from "@/lib/price-simulator/calc"

const BADGE = { popular: "人気", standard: "定番" } as const

const yen = (v: number) => `${v.toLocaleString()}円`

/** 料金計算とまったく同じ出し方で、板だけの金額と取り付け込みの金額（税込）を出す */
const priceOf = (width: number, height: number) => calcSimulator({ width, height, qty: 1, designCost: 0, lightCost: 0, finishCost: 0 })

/** データ側の **強調** を太字にする */
function renderNote(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="text-primary">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

const head = "px-1.5 py-3.5 text-[15px] font-bold leading-snug first:pl-3.5 last:pr-3 md:px-6 md:text-base md:first:pl-6 md:last:pr-6"
const cell = "whitespace-nowrap px-1.5 pt-4 md:px-6"

export function PriceCategory({ category }: { category: PriceListCategoryConfig }) {
  return (
    <div className="min-w-0">
      <h3 className="text-[1.375rem] font-black leading-snug text-primary">
        <Jp>{category.title}</Jp>
      </h3>
      <p className="mt-1.5 text-base leading-[1.75] text-foreground">{category.description}</p>

      <div className="mt-4 overflow-hidden rounded-3xl bg-card ring-1 ring-border">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-primary text-primary-foreground">
              <th scope="col" className={head}>
                <span className="inline-block">大きさ</span>
                <span className="inline-block">（横×縦）</span>
              </th>
              <th scope="col" className={head}>看板だけ</th>
              <th scope="col" className={head}>
                <span className="inline-block">取り付け</span>
                <span className="inline-block">まで</span>
              </th>
            </tr>
          </thead>
          {category.items.map((item) => {
            const sum = priceOf(item.width, item.height)
            return (
              // 金額の行と、使い道の行。スマホでも大きさと金額が1行に並び、使い道は横いっぱいに読める
              <tbody key={`${item.width}-${item.height}`} className="border-b border-border last:border-b-0">
                <tr className="align-baseline">
                  <th scope="row" className={`${cell} pl-3.5 text-base font-black text-primary md:pl-6 md:text-lg`}>
                    {Math.round(item.width / 10)}×{Math.round(item.height / 10)}cm
                  </th>
                  <td className={`${cell} text-base font-black text-primary md:text-lg`}>{yen(sum.onlyTotalInTax)}</td>
                  <td className={`${cell} pr-3 text-[15px] font-bold text-foreground md:pr-6 md:text-[17px]`}>{yen(sum.installTotalInTax)}〜</td>
                </tr>
                <tr>
                  <td colSpan={3} className="px-3.5 pb-4 pt-1 text-[15px] leading-[1.7] text-foreground md:px-6 md:text-base">
                    {item.badge && (
                      <span className="mr-2 inline-block rounded bg-accent px-2 py-0.5 text-[15px] font-bold leading-normal text-accent-foreground">
                        {BADGE[item.badge]}
                      </span>
                    )}
                    {item.use}
                  </td>
                </tr>
              </tbody>
            )
          })}
        </table>
        {category.note && <p className="border-t border-border bg-secondary px-4 py-4 text-[15px] leading-[1.8] text-foreground md:px-6">{renderNote(category.note)}</p>}
      </div>
    </div>
  )
}

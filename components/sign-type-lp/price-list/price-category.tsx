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

const head = "whitespace-nowrap px-3 py-3.5 text-[15px] font-bold md:px-6 md:text-base"
const price = "whitespace-nowrap px-3 py-4 text-base md:px-6 md:text-[17px]"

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
              <th scope="col" className={head}>大きさと使い道</th>
              <th scope="col" className={head}>看板だけ</th>
              <th scope="col" className={head}>取付込み</th>
            </tr>
          </thead>
          <tbody>
            {category.items.map((item) => {
              const sum = priceOf(item.width, item.height)
              return (
              <tr key={`${item.width}-${item.height}`} className="border-b border-border align-top last:border-b-0">
                <th scope="row" className="px-3 py-4 md:px-6">
                  <span className="block text-base font-black leading-snug text-primary md:text-[17px]">
                    横{Math.round(item.width / 10)}×縦{Math.round(item.height / 10)}cm
                    {item.badge && (
                      <span className="ml-2 inline-block rounded bg-accent px-2 py-0.5 align-[0.1em] text-[15px] font-bold leading-normal text-accent-foreground">
                        {BADGE[item.badge]}
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-[15px] font-normal leading-[1.6] text-foreground">{item.use}</span>
                </th>
                <td className={`${price} font-black text-primary`}>{yen(sum.onlyTotalInTax)}</td>
                <td className={`${price} font-bold text-foreground`}>{yen(sum.installTotalInTax)}〜</td>
              </tr>
              )
            })}
          </tbody>
        </table>
        {category.note && <p className="border-t border-border bg-secondary px-4 py-4 text-[15px] leading-[1.8] text-foreground md:px-6">{renderNote(category.note)}</p>}
      </div>
    </div>
  )
}

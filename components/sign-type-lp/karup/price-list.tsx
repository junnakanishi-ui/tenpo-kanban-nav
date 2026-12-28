import { KARUP_PRICE_CHARS, KARUP_PRICE_HEIGHTS, KARUP_PRICE_LIST_NOTE } from "@/data/sign-types/karup-letter"
import { calcKarup, type Thickness } from "@/data/simulators/karup-letter"
import { PriceMatrix } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

const THICKNESSES: readonly Thickness[] = ["10mm", "20mm", "30mm"]

/** 料金計算と同じ出し方で、6文字の店名を作ったときの合計（税込）を出す */
const priceOf = (charHeight: number, thickness: Thickness) =>
  `${calcKarup({ color: "white", charType: "english", charHeight, charCount: KARUP_PRICE_CHARS, thickness, finish: "sheet", designCost: 0 }).onlyTotalInTax.toLocaleString()}円`

export function PriceList() {
  return (
    <section id="price-list" aria-labelledby="price-list-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="price-list-heading" title="6文字の店名を作ると、いくら？" lead="文字の高さと厚みごとの合計です。看板だけを作って届ける場合の目安にしてください。" />
        <PriceMatrix
          className="mt-8 md:mt-10"
          columns={["文字の高さ", ...THICKNESSES.map((t) => `厚み${t}`)]}
          rows={KARUP_PRICE_HEIGHTS.map((h) => [`${h / 10}cm`, ...THICKNESSES.map((t) => priceOf(h, t))])}
        />
        <p className="mt-5 text-[15px] leading-[1.8] text-foreground">{KARUP_PRICE_LIST_NOTE}</p>
      </div>
    </section>
  )
}

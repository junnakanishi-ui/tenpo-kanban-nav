import { KARUP_PRICE_LIST, KARUP_PRICE_LIST_NOTE } from "@/data/sign-types/karup-letter"
import { PriceMatrix } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"

export function PriceList() {
  return (
    <section id="price-list" aria-labelledby="price-list-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="price-list-heading" title="文字の高さと厚みの価格表" lead="1文字あたりの金額です。看板だけを作って届ける場合の目安にしてください。" />
        <PriceMatrix
          className="mt-8 md:mt-10"
          columns={["文字の高さ", "厚み10mm", "厚み20mm", "厚み30mm"]}
          rows={KARUP_PRICE_LIST.map((r) => [r.height, r.t10, r.t20, r.t30])}
        />
        <p className="mt-5 text-[15px] leading-[1.8] text-foreground">{KARUP_PRICE_LIST_NOTE}</p>
      </div>
    </section>
  )
}

import { ArrowRight, Calculator } from "lucide-react"
import { PLATE_SIGN_PRICE_LIST } from "@/data/sign-types/plate-sign"
import { SectionHeading } from "@/components/site/section-heading"
import { Jp } from "@/components/site/jp"
import { PriceCategory } from "./price-category"

export function PriceList() {
  return (
    <section id="price-list" aria-labelledby="price-list-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="price-list-heading" title="大きさごとの価格" lead="よく選ばれる13の大きさを、使い道ごとにまとめました。金額はすべて税込です。" />

        <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-12">
          {PLATE_SIGN_PRICE_LIST.map((category) => (
            <PriceCategory key={category.id} category={category} />
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-secondary p-6 md:mt-14 md:flex md:items-center md:justify-between md:gap-10 md:p-9">
          <div>
            <h3 className="text-xl font-black leading-snug text-primary md:text-2xl">
              <Jp>表にない大きさも、1cm単位で作れます</Jp>
            </h3>
            <p className="mt-2 text-base leading-[1.8] text-foreground">穴あけ・巻き込み・照明を足したときの金額も、その場で計算できます。</p>
          </div>
          <a
            href="#simulator"
            className="mt-5 inline-flex min-h-[3.25rem] shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 max-md:w-full md:mt-0"
          >
            <Calculator className="h-5 w-5" aria-hidden="true" />
            自分のサイズで計算する
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

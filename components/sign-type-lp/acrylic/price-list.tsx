import {
  ACRYLIC_PRICE_LIST_MEDIUM,
  ACRYLIC_PRICE_LIST_NOTE,
  ACRYLIC_PRICE_LIST_SMALL,
  ACRYLIC_THICKNESS_GUIDE,
} from "@/data/sign-types/acrylic-sign"
import { ACRYLIC_SIZES, getAcrylicPrice, type AcrylicType, type SizeKey } from "@/data/simulators/acrylic-sign"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

type Row = (typeof ACRYLIC_PRICE_LIST_SMALL)[number]

/** 料金計算と同じ元データから、厚み3mm・面取りなしの金額（税込）を出す */
const priceOf = (type: AcrylicType, key: SizeKey) => {
  const n = getAcrylicPrice(type, "3mm", key, false)
  return n == null ? "—" : `${n.toLocaleString()}円`
}

function PriceTable({ title, rows }: { title: string; rows: readonly Row[] }) {
  return (
    <div className="min-w-0">
      <h3 className="text-[1.375rem] font-black text-primary"><Jp>{title}</Jp></h3>
      <div className="mt-4 overflow-hidden rounded-3xl bg-card ring-1 ring-border">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-primary text-primary-foreground">
              <th scope="col" className="whitespace-nowrap px-3 py-3.5 text-[15px] font-bold md:px-6 md:text-base">大きさと使い道</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3.5 text-[15px] font-bold md:px-6 md:text-base">透明3mm</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3.5 text-[15px] font-bold md:px-6 md:text-base">白・黒3mm</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-b border-border align-top last:border-b-0">
                <th scope="row" className="px-3 py-3.5 md:px-6 md:py-4">
                  <span className="block text-base font-black text-primary md:text-[17px]">{ACRYLIC_SIZES.find((s) => s.key === row.key)?.label}</span>
                  <span className="mt-0.5 block text-[15px] font-normal leading-[1.6] text-foreground">{row.use}</span>
                </th>
                <td className="whitespace-nowrap px-3 py-3.5 text-base font-bold text-primary md:px-6 md:py-4 md:text-[17px]">{priceOf("transparent", row.key)}</td>
                <td className="whitespace-nowrap px-3 py-3.5 text-base font-bold text-primary md:px-6 md:py-4 md:text-[17px]">{priceOf("white", row.key)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function PriceList() {
  return (
    <section id="price-list" aria-labelledby="price-list-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="price-list-heading" title="大きさごとの価格" lead="看板だけを作って届ける場合の金額です。" />
        <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-2 lg:gap-8">
          <PriceTable title="小さいサイズ" rows={ACRYLIC_PRICE_LIST_SMALL} />
          <PriceTable title="中くらいのサイズ" rows={ACRYLIC_PRICE_LIST_MEDIUM} />
        </div>
        <dl className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {ACRYLIC_THICKNESS_GUIDE.map((item) => (
            <div key={item.thickness} className="border-t-4 border-primary/20 pt-4">
              <dt className="text-xl font-black text-primary">{item.thickness}</dt>
              <dd className="mt-2 text-base leading-[1.8] text-foreground">{item.desc}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[15px] leading-[1.8] text-foreground">{ACRYLIC_PRICE_LIST_NOTE}</p>
      </div>
    </section>
  )
}

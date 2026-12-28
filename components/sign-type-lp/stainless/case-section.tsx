import Image from "next/image"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

const CASES = [
  {
    id: "01",
    spec: "SUS切文字 塗装仕上げ",
    size: "文字H200×3t",
    price: "105,600円",
  },
  {
    id: "02",
    spec: "SUS切文字 塗装仕上げ2色",
    size: "W543×H200×4t",
    price: "72,600円",
  },
  {
    id: "03",
    spec: "SUS切文字 HL仕上げ＋ベース箱曲げ焼付塗装1色",
    size: "文字H161/H100×5t、ベースW1400×H500×D20",
    price: "171,600円",
  },
  {
    id: "04",
    spec: "SUS切文字 塗装仕上げ",
    size: "文字H76/H28×3t",
    price: "85,800円",
  },
  {
    id: "05",
    spec: "SUS切文字 黒マット塗装仕上げ",
    size: "W750×H265×3t",
    price: "92,400円",
  },
  {
    id: "06",
    spec: "SUS切文字 塗装＋HL仕上げ",
    size: "文字H120〜H370×4t",
    price: "171,600円",
  },
] as const

export function CaseSection() {
  return (
    <section id="works" aria-labelledby="works-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="works-heading" title="仕上げと大きさ別の、価格の例" lead="仕上げと大きさで、だいたいこのくらいの金額になります。" />

        <ul className="swipe mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
          {CASES.map((item) => (
            <li key={item.id}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                <Image
                  src={`/images/sign-types/stainless-letter/case-${item.id}.jpg`}
                  alt={`${item.spec}（${item.size}）`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <p className="mt-4 text-[1.375rem] font-black leading-none text-primary">{item.price}</p>
              <p className="mt-2.5 text-base font-bold leading-[1.6] text-primary">
                <Jp>{item.spec}</Jp>
              </p>
              <p className="mt-1 text-base leading-[1.7] text-foreground">{item.size}</p>
            </li>
          ))}
        </ul>

        <p className="mt-7 text-base leading-[1.85] text-foreground">
          税込の目安です。台座付き・2色・箱曲げなどの特別な作りは、内容を伺ってお見積もりします。
        </p>
      </div>
    </section>
  )
}

import Image from "next/image"
import { Plus } from "lucide-react"
import { Jp } from "@/components/site/jp"

const PARTS = [
  {
    title: "看板をつくる費用",
    price: "1,562円〜",
    text: "材料と印刷・加工の代金です。大きさと種類で決まります。いちばん選ばれるプレート看板は6,800円〜です。",
    zero: null,
    img: { src: "/images/sign-types/channel-letter/make-wiring.jpg", alt: "工場で看板を組み立てているスタッフ" },
  },
  {
    title: "デザインの費用",
    price: "5,500円〜",
    text: "店名やロゴをきれいに配置する作業です。文字だけなら5,500円〜、写真やイラスト入りは8,800円〜。",
    zero: "印刷用のデータがあれば 0円",
    img: { src: "/images/sign-types/storefront-banner/flow-design.jpg", alt: "パソコンで看板のデザインを作っているところ" },
  },
  {
    title: "取り付けの費用",
    price: "38,500円〜",
    text: "職人が伺って付ける作業です（作業33,000円〜＋交通費など5,500円〜）。高い場所は作業車の費用が加わります。",
    zero: "自分で付けるなら 0円",
    img: { src: "/images/sign-types/freestanding-sign/const-crane-shop.jpg", alt: "作業車で看板を取り付けている職人" },
  },
]

/** 「看板の金額は、この3つの合計」。初めての人が見積もりの中身を想像できるようにする */
export function PriceFormula({ className = "" }: { className?: string }) {
  return (
    <ol className={`grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch md:gap-5 ${className}`.trim()}>
      {PARTS.map((p, i) => (
        <li key={p.title} className="contents">
          {i > 0 && (
            <span aria-hidden="true" className="flex items-center justify-center text-accent">
              <Plus className="h-9 w-9 md:h-10 md:w-10" strokeWidth={3.5} />
            </span>
          )}
          <div className="flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border">
            <div className="relative aspect-[16/9] bg-muted md:aspect-[3/2]">
              <Image src={p.img.src} alt={p.img.alt} fill sizes="(min-width: 1280px) 370px, (min-width: 768px) 30vw, 94vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-5 md:p-6">
              <h3 className="text-lg font-black leading-snug text-primary md:text-xl">
                <Jp>{p.title}</Jp>
              </h3>
              <p className="mt-1 text-[1.75rem] font-black leading-tight text-primary md:text-[2rem]">{p.price}</p>
              <p className="mt-3 text-base leading-[1.8] text-foreground">{p.text}</p>
              {p.zero && (
                <p className="mt-auto pt-4">
                  <span className="inline-block rounded-lg bg-accent px-3 py-1.5 text-base font-black text-accent-foreground">{p.zero}</span>
                </p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

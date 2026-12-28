import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight, Check } from "lucide-react"
import { visual, type VisualSlotId } from "@/lib/visual"
import { ROUTES } from "@/lib/routes"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

const plans: {
  img: VisualSlotId
  title: string
  /** 費用の目安（プレート看板を頼んだ場合） */
  price: string
  desc: string
  points: string[]
  href: string
  link: string
}[] = [
  {
    img: "home-service-production",
    title: "作るだけ頼む",
    price: "プレート看板なら 7,480円〜",
    desc: "看板だけを作って、お店や工務店さんにお届けします。付けてくれる人が決まっている方に。",
    points: ["いちばん安く済む", "全国どこへでも発送", "1枚からでも歓迎"],
    href: ROUTES.productionOnly,
    link: "製作だけの頼み方",
  },
  {
    img: "home-service-diy",
    title: "自分で付ける",
    price: "取り付け費は 0円",
    desc: "のぼり・スタンド看板・窓の文字・小さめのプレートなら、届いたその日に自分で付けられます。",
    points: ["付け方の説明書つき", "電話やLINEで聞ける", "軽くて小さい看板向き"],
    href: "/guide/diy-sign",
    link: "自分で付けるときのコツ",
  },
  {
    img: "home-service-full",
    title: "取り付けまで任せる",
    price: "プレート看板なら 約4.6万円〜",
    desc: "場所の確認から、デザイン、製作、取り付けまで。古い看板を外すところから頼めます。",
    points: ["全国47都道府県で対応", "高い場所・電気工事も", "窓口はずっと1つ"],
    href: ROUTES.installation,
    link: "取り付けの内容と費用",
  },
]

/** 頼み方の3つの違い */
export function ServiceTypes() {
  return (
    <section id="service-types" aria-labelledby="service-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="service-heading"
          title="頼み方は、3通りから選べます"
          lead="作るだけでも、取り付けまで全部でも。決めきれないときは、両方の金額をお出しするので見くらべてください。"
        />
        <ul className="mt-8 grid gap-10 md:mt-10 md:grid-cols-3 md:gap-7">
          {plans.map((p) => {
            const img = visual(p.img)
            return (
              <li key={p.title} className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1280px) 390px, (min-width: 768px) 32vw, 94vw" className="object-cover" />
                </div>
                <h3 className="mt-5 text-[1.375rem] font-black leading-snug text-primary md:text-2xl">
                  <Jp>{p.title}</Jp>
                </h3>
                <p className="mt-1.5 text-base font-black text-accent md:text-lg">
                  <Jp>{p.price}</Jp>
                </p>
                <p className="mt-3 text-base leading-[1.85] text-foreground">{p.desc}</p>
                <ul className="mt-4 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-base font-bold text-primary">
                      <Check className="mt-1 h-[18px] w-[18px] shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-5">
                  <Link href={p.href} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
                    {p.link}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

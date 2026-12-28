import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

const items: { img: VisualSlotId; title: string; desc: string; cta: string; href: string }[] = [
  {
    img: "home-start-diagnosis",
    title: "質問に答えて、30秒で診断",
    desc: "業種・場所・予算を選ぶだけで、合いそうな看板がわかります。名前や連絡先の入力はいりません。",
    cta: "診断をはじめる",
    href: "/diagnosis",
  },
  {
    img: "home-start-simulator",
    title: "大きさを選んで、値段を試算",
    desc: "サイズや取り付けの有無を選ぶと、その場でおおよその金額が出ます。",
    cta: "値段を試算する",
    href: "/price",
  },
  {
    img: "home-start-photo",
    title: "写真を送って、おまかせ",
    desc: "お店の写真を1枚送ってください。合う看板と金額の目安を、翌営業日までにお返しします。",
    cta: "写真で相談する",
    href: "/service/photo-consult",
  },
]

/** 「どれがいいか、まだわからない」人の3つの入り口 */
export function StartHere() {
  return (
    <section id="start-here" aria-labelledby="start-here-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="start-here-heading" title="どれがいいか迷ったら、この3つから" lead="まだ何も決まっていなくて大丈夫です。どれも無料で使えます。" />
        <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {items.map((item) => {
            const img = visual(item.img)
            return (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="group grid h-full grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-shadow hover:shadow-lg md:flex md:flex-col md:rounded-3xl"
                >
                  <span className="relative block h-full overflow-hidden bg-muted md:aspect-[4/3] md:h-auto">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 768px) 32vw, 120px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-4 md:p-7">
                    <span className="text-lg font-black leading-snug text-primary md:text-[1.375rem]">
                      <Jp>{item.title}</Jp>
                    </span>
                    <span className="mt-2 text-base leading-[1.75] text-foreground md:mt-3 md:flex-1">{item.desc}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-base font-black text-accent md:mt-5">
                      {item.cta}
                      <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

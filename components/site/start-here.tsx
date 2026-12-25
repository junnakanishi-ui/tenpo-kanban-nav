import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

const items: {
  img: VisualSlotId
  eyebrow: string
  title: string
  desc: string
  cta: string
  href: string
  tone: "primary" | "accent" | "outline"
}[] = [
  {
    img: "home-start-diagnosis",
    eyebrow: "STEP 01",
    title: "30秒で看板診断",
    desc: "業種・設置場所・予算を選ぶだけ。あなたのお店に合う看板の種類を提案します。",
    cta: "診断をはじめる",
    href: "/diagnosis",
    tone: "primary",
  },
  {
    img: "home-start-simulator",
    eyebrow: "STEP 02",
    title: "概算価格シミュレーター",
    desc: "サイズ・素材・施工有無から、見積もり前に相場感をチェックできます。",
    cta: "価格をシミュレートする",
    href: "/price",
    tone: "accent",
  },
  {
    img: "home-start-photo",
    eyebrow: "STEP 03",
    title: "写真を送って相談",
    desc: "店舗外観の写真を1枚送るだけで、最適な看板の種類とサイズをご提案します。",
    cta: "写真で相談する",
    href: "/service/photo-consult",
    tone: "outline",
  },
]

export function StartHere() {
  return (
    <section id="start-here" aria-labelledby="start-here-heading" className="bg-secondary/60">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">START HERE</p>
          <h2 id="start-here-heading" className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            <Jp>まずはここから。3つの入り口</Jp>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-foreground">
            看板選びは、ここから始めれば大丈夫。診断・価格・写真相談、お好きな入り口からどうぞ。
          </p>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {items.map((item) => {
            const img = visual(item.img)
            const card =
              item.tone === "primary"
                ? "bg-primary text-primary-foreground"
                : item.tone === "accent"
                  ? "bg-accent text-accent-foreground"
                  : "bg-card text-foreground ring-1 ring-border"
            const badge =
              item.tone === "primary"
                ? "bg-accent text-accent-foreground"
                : item.tone === "accent"
                  ? "bg-primary text-primary-foreground"
                  : "bg-accent text-accent-foreground"
            return (
              <li
                key={item.title}
                className={`group flex flex-col overflow-hidden rounded-3xl shadow-sm transition-shadow hover:shadow-lg ${card}`}
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                  <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[12px] font-bold tracking-widest ${badge}`}>
                    {item.eyebrow}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="text-xl font-bold leading-snug md:text-2xl"><Jp>{item.title}</Jp></h3>
                  <p className="mb-6 mt-3 text-sm leading-relaxed opacity-90 md:text-base">{item.desc}</p>
                  <a
                    href={item.href}
                    className={`mt-auto inline-flex items-center gap-1.5 self-start rounded-full px-5 py-2.5 text-sm font-bold transition-transform hover:translate-x-0.5 ${
                      item.tone === "outline"
                        ? "bg-primary text-primary-foreground"
                        : "bg-background/15 text-current backdrop-blur-sm hover:bg-background/25"
                    }`}
                  >
                    {item.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

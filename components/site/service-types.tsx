import Image from "next/image"
import { Check } from "lucide-react"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

const plans: {
  img: VisualSlotId
  title: string
  subtitle: string
  desc: string
  points: string[]
  tone: "card" | "primary"
  recommended?: boolean
}[] = [
  {
    img: "home-service-production",
    title: "製作のみ",
    subtitle: "Manufacturing Only",
    desc: "看板本体のみを製作・配送。取付業者がすでに決まっている方や、自社設備で取り付ける法人向け。",
    points: ["最も低コスト", "全国配送可", "取付は別手配が必要"],
    tone: "card",
  },
  {
    img: "home-service-diy",
    title: "自分で取付",
    subtitle: "DIY Install",
    desc: "両面テープやビス止めで取り付けられるサインに対応。取付方法のサポート資料もお渡しします。",
    points: ["小型サイン向け", "取付ガイド付き", "費用を抑えられる"],
    tone: "card",
  },
  {
    img: "home-service-full",
    title: "施工込み",
    subtitle: "Full Service",
    desc: "現地調査・製作・取付・既存看板の撤去まで、看板まわりをまるごとお任せできます。",
    points: ["全国の協力施工店と連携", "高所・電飾も対応", "ワンストップで安心"],
    tone: "primary",
    recommended: true,
  },
]

export function ServiceTypes() {
  return (
    <section id="service-types" aria-labelledby="service-heading" className="bg-secondary/60">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">SERVICE TYPE</p>
          <h2 id="service-heading" className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            <Jp>製作のみ・自分で取付・施工込みの違い</Jp>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-foreground">
            予算と状況に合わせて選べる、3つの依頼方法。迷ったら「施工込み」がおすすめです。
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {plans.map((p) => {
            const img = visual(p.img)
            const isPrimary = p.tone === "primary"
            return (
              <li
                key={p.title}
                className={`relative flex flex-col overflow-hidden rounded-3xl ${
                  isPrimary
                    ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20 ring-2 ring-accent"
                    : "bg-card text-foreground ring-1 ring-border"
                }`}
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                  {p.recommended && (
                    <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow-sm">
                      おすすめ
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <p className="text-[12px] font-bold tracking-widest text-accent">{p.subtitle}</p>
                  <h3 className="mt-1 text-xl font-bold leading-tight md:text-2xl"><Jp>{p.title}</Jp></h3>
                  <p className={`mt-4 text-sm leading-relaxed md:text-base ${isPrimary ? "opacity-90" : "text-foreground"}`}>
                    {p.desc}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span className={isPrimary ? "opacity-90" : "text-foreground"}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

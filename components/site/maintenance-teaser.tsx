import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { ROUTES } from "@/lib/routes"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

const ITEMS: { img: VisualSlotId; title: string; desc: string; href: string }[] = [
  { img: "home-more-repair", title: "光らない・色あせた看板を直す", desc: "LEDへの交換、表の板やシートの張り替え。ほかの会社が付けた看板でも大丈夫です。", href: ROUTES.repair },
  { img: "home-more-removal", title: "古い看板を外して、処分する", desc: "閉店・移転・退去のときに。壁の穴の補修までまとめて頼めます。33,000円〜。", href: ROUTES.removal },
  { img: "home-more-inspection", title: "落ちないか、点検する", desc: "台風の前や、付けてから数年たったときに。写真つきの報告書をお渡しします。", href: ROUTES.inspection },
  { img: "home-more-design", title: "デザインだけ頼む", desc: "文字だけなら5,500円〜。お店の写真に合わせて、仕上がりを見ながら決められます。", href: ROUTES.design },
]

/** 新しく作る以外の相談（修理・撤去・点検・デザイン） */
export function MaintenanceTeaser() {
  return (
    <section aria-labelledby="maint-heading" className="bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="maint-heading"
          title="いまある看板のことも、どうぞ"
          lead="直したい、外したい、落ちないか心配。新しく作る以外のご相談も、全国どこでも受けています。"
          action={
            <Link href={ROUTES.area} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
              お住まいの地域の対応を見る
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
          {ITEMS.map((it) => {
            const img = visual(it.img)
            return (
              <li key={it.href}>
                <Link
                  href={it.href}
                  className="group grid h-full grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-shadow hover:shadow-lg lg:grid-cols-[15rem_minmax(0,1fr)] md:rounded-3xl"
                >
                  <span className="relative block min-h-[8.5rem] overflow-hidden bg-muted lg:min-h-[12rem]">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 240px, 120px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </span>
                  <span className="flex flex-col justify-center p-4 md:p-6">
                    <span className="text-lg font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
                      <Jp>{it.title}</Jp>
                    </span>
                    <span className="mt-2 text-base leading-[1.75] text-foreground">{it.desc}</span>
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

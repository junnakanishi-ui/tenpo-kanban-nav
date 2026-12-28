import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { EC_LINKS, EC } from "@/data/guides/ec-links"
import { EcLink } from "@/components/guide/ec-link"
import { SectionHeading } from "@/components/site/section-heading"
import { Jp } from "@/components/site/jp"

type EcKey = keyof typeof EC_LINKS

/** 既製品・資材だけ欲しい人を、看板通販サインシティへ案内する帯 */
const PICKS: { key: EcKey; img: string; alt: string; note: string }[] = [
  { key: "standA", img: "/images/sign-types/stand-sign/var-a-white.jpg", alt: "白いA型スタンド看板", note: "店先に置くだけ。屋外用のアルミ製から木製まで。" },
  { key: "nobori", img: "/images/explain/scene/nobori-ready.jpg", alt: "「営業中」「テイクアウト」「新規開店」ののぼり旗", note: "「営業中」「ランチ」など、できあいの旗は1枚990円。" },
  { key: "alumiboard", img: "/images/explain/anatomy/plate-sign.webp", alt: "アルミ複合板の層をずらして見せた図", note: "看板の土台になる板。好きな大きさに切って届きます。" },
]

export function EcBand({ location = "home", className = "bg-secondary" }: { location?: string; className?: string }) {
  return (
    <section aria-labelledby="ec-band-heading" className={className}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <SectionHeading
          id="ec-band-heading"
          title="看板や材料だけ買いたい方はこちら！"
          lead="同じ会社が運営する看板通販「サインシティ」なら、できあいの看板も材料も1点から買えます。ネット最安に挑戦中です！"
          action={
            <EcLink
              href={EC.top}
              location={`ec-band:${location}`}
              className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              サインシティを見る
              <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </EcLink>
          }
        />
        <ul className="swipe mt-7 grid gap-5 sm:grid-cols-3 md:mt-9 md:gap-6">
          {PICKS.map((p) => {
            const l = EC_LINKS[p.key]
            return (
              <li key={p.key}>
                <EcLink href={l.href} location={`ec-band:${location}`} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                    <Image src={p.img} alt={p.alt} fill sizes="(min-width: 1280px) 390px, (min-width: 640px) 32vw, 80vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </span>
                  <span className="mt-3.5 flex items-center gap-1.5 text-lg font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
                    <Jp>{l.item}</Jp>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-base leading-[1.75] text-foreground">{p.note}</span>
                </EcLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

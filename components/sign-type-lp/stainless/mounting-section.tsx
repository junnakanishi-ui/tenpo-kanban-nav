import Image from "next/image"
import { Check } from "lucide-react"
import { STAINLESS_MOUNTINGS, type StainlessMounting } from "@/data/simulators/stainless-letter"
import { Jp } from "@/components/site/jp"
import { SectionHeading } from "@/components/site/section-heading"

const MOUNTING_IMAGES: Record<StainlessMounting, { src: string; alt: string }> = {
  ボルト出し: {
    src: "/images/sign-types/stainless-letter/mounting-bolt.jpg",
    alt: "スタッドボルトで壁面から浮かせて取り付けたステンレス切文字。屋外ファサードの強度と立体感を示す事例",
  },
  両面テープ: {
    src: "/images/sign-types/stainless-letter/mounting-tape.jpg",
    alt: "オフィス内装のガラス面に両面テープで取り付けたステンレス切文字ロゴ。穴あけ不要の装飾サイン事例",
  },
}

export function MountingSection() {
  return (
    <section id="mounting" aria-labelledby="mounting-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="mounting-heading" title="付け方は2つ。壁から浮かせるか、貼るか" lead="屋外ならボルト、店内やガラスなら両面テープが目安です。" />

        <ul className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 md:gap-6">
          {STAINLESS_MOUNTINGS.map((mounting) => {
            const image = MOUNTING_IMAGES[mounting.id]
            return (
              <li
                key={mounting.id}
                className="overflow-hidden rounded-3xl bg-card ring-1 ring-border"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-secondary to-muted">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="p-5 md:p-8">
                  <h3 className="text-xl font-black leading-snug text-primary md:text-2xl"><Jp>{mounting.name}</Jp></h3>
                  <p className="mt-2.5 text-base leading-[1.85] text-foreground">{mounting.desc}</p>

                  <ul className="mt-4 space-y-2">
                    {mounting.pros.map((pro) => (
                      <li key={pro} className="flex gap-2.5 text-base leading-[1.7] text-primary">
                        <Check
                          className="mt-1 h-5 w-5 shrink-0 text-accent"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-2 space-y-2">
                    {mounting.cons.map((con) => (
                      <li key={con} className="flex gap-2.5 text-base leading-[1.7] text-foreground">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-primary/40" />
                        </span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 text-base font-bold leading-[1.7] text-primary">{mounting.scene}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <dl className="mt-10 grid gap-x-10 gap-y-7 md:mt-12 md:grid-cols-2">
          <div className="border-t-4 border-accent pt-4">
            <dt className="text-xl font-black leading-snug text-primary">
              <Jp>お店の外に付けるなら、ボルト出し</Jp>
            </dt>
            <dd className="mt-2 text-base leading-[1.85] text-foreground">
              店の入口や社名サインのように長く外に出すなら、ボルトで固定する付け方が安心です。壁から少し浮かせて、影を出すこともできます。
            </dd>
          </div>
          <div className="border-t-4 border-primary/20 pt-4">
            <dt className="text-xl font-black leading-snug text-primary">
              <Jp>店内やオフィスのロゴなら、両面テープ</Jp>
            </dt>
            <dd className="mt-2 text-base leading-[1.85] text-foreground">
              原寸大の位置合わせ用紙を一緒にお届けするので、ご自身でもまっすぐ付けられます。穴を開けられない壁やガラスにも向いています。
            </dd>
          </div>
        </dl>

        <p className="mt-7 border-l-4 border-accent pl-4 text-base leading-[1.85] text-foreground">
          両面テープで貼る方法は、厚み3mm・文字の高さ15cm以下のときだけ使えます（壁から浮かせる加工はできません）。屋外・大型・重量物には不向きのため、該当する場合はボルト出しをお選びください。
        </p>
      </div>
    </section>
  )
}

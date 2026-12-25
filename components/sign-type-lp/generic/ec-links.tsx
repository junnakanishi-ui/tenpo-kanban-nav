import Image from "next/image"
import { ExternalLink, ShoppingCart } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"

export function LpEcLinks({ lp }: { lp: SignTypeLP }) {
  if (!lp.ec) return null
  const { title, lead, items } = lp.ec

  return (
    <section id="ec" aria-labelledby="ec-heading" className="bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="ec-heading" eyebrow="ONLINE SHOP" title={title} lead={lead} />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
          {items.map((item) => (
            <li key={item.url}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                {item.image && (
                  <div className="relative aspect-[16/9]">
                    <Image src={item.image.src} alt={item.image.alt} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[12px] font-bold text-accent-foreground">
                    <ShoppingCart className="h-3 w-3" aria-hidden="true" />
                    ネット最安挑戦中
                  </span>
                  <h3 className="mt-3 text-base font-black text-primary"><Jp>{item.name}</Jp></h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  <div className="mt-auto flex items-end justify-between pt-4">
                    {item.price ? <span className="text-sm font-black text-primary">{item.price}</span> : <span />}
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                      サインシティで見る
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          看板通販サインシティは当社（株式会社トレード）が運営する看板・看板材料の通販サイトです。
        </p>
      </div>
    </section>
  )
}

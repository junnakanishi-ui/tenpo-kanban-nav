import Image from "next/image"
import Link from "next/link"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"

export function LpIndustries({ lp }: { lp: SignTypeLP }) {
  if (!lp.industries) return null
  const { title, lead, items } = lp.industries

  return (
    <section id="by-industry" aria-labelledby="by-industry-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="by-industry-heading" eyebrow="BY INDUSTRY" title={title} lead={lead} />

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
          {items.map((item) => {
            const body = (
              <>
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-primary"><Jp>{item.industry}</Jp></h3>
                  <p className="mt-1 text-sm font-bold text-accent">{item.catch}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  {item.href && <span className="mt-3 inline-block text-sm font-bold text-primary">業種別ページを見る →</span>}
                </div>
              </>
            )
            const cls =
              "block overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-all hover:-translate-y-0.5 hover:shadow-xl"
            return (
              <li key={item.id}>
                {item.href ? (
                  <Link href={item.href} className={cls}>
                    {body}
                  </Link>
                ) : (
                  <article className={cls}>{body}</article>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

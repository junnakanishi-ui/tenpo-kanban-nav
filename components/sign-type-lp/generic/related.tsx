import Image from "next/image"
import Link from "next/link"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { signTypes } from "@/data/signTypes"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"

export function LpRelated({ lp }: { lp: SignTypeLP }) {
  const items = lp.related
    .map((slug) => signTypes.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
  if (items.length === 0) return null

  return (
    <section id="related-signs" aria-labelledby="related-signs-heading" className="bg-muted/50">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="related-signs-heading"
          eyebrow="RELATED"
          title="他の看板種類も気になる方へ"
          lead="店舗の用途や目的に応じて、最適な看板種類は変わります。組み合わせのご提案も可能です。"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
          {items.map((item) => {
            const body = (
              <>
                <div className={`relative aspect-[16/10] ${!item.ready ? "opacity-60" : ""}`}>
                  <Image src={item.img} alt={item.alt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className={`p-5 ${!item.ready ? "opacity-60" : ""}`}>
                  <h3 className="text-lg font-bold text-primary"><Jp>{item.name}</Jp></h3>
                  <p className="mt-1 text-xs font-bold text-accent">{item.price}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  <div className="mt-4">
                    {item.ready ? (
                      <span className="text-sm font-bold text-primary">詳細を見る →</span>
                    ) : (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-xs font-bold text-muted-foreground">準備中</span>
                    )}
                  </div>
                </div>
              </>
            )
            return item.ready ? (
              <Link
                key={item.slug}
                href={item.href}
                className="overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                {body}
              </Link>
            ) : (
              <article key={item.slug} className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
                {body}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

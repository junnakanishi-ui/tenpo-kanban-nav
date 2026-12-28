import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/site/section-heading"
import { Jp, jp } from "@/components/site/jp"
import { EcTextLink } from "@/components/explain/ec-text-link"
import type { Anatomy } from "@/data/sign-explain"

/**
 * 「そもそもどんな物？」の図解。写真の上に番号の印を置き、横に説明を並べる。
 * 印の位置は data/sign-explain.ts の x / y（画像の左上からの％）。
 */
export function AnatomyFigure({ data, className = "" }: { data: Anatomy; className?: string }) {
  return (
    <figure className={`@container ${className}`.trim()}>
      <div className="grid gap-6 @4xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @4xl:items-center @4xl:gap-12">
        <div className="relative -mx-4 aspect-[4/3] overflow-hidden bg-muted sm:mx-0 sm:rounded-3xl">
          <Image
            src={data.image.src}
            alt={data.image.alt}
            fill
            sizes="(min-width: 1024px) 700px, 100vw"
            className="object-cover"
          />
          {data.points.map((p, i) => (
            <span
              key={p.title}
              aria-hidden="true"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-base font-black text-accent-foreground shadow-lg ring-4 ring-white/90 md:h-11 md:w-11 md:text-lg"
            >
              {i + 1}
            </span>
          ))}
        </div>
        <figcaption>
          <ol className="border-b border-border @2xl:grid @2xl:grid-cols-2 @2xl:gap-x-8 @4xl:block">
            {data.points.map((p, i) => (
              <li key={p.title} className="flex gap-4 border-t border-border py-4 md:py-5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-base font-black text-accent-foreground"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-lg font-black leading-snug text-primary">
                    <Jp>{p.title}</Jp>
                  </p>
                  <p className="mt-1 text-base leading-[1.8] text-foreground">{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </figcaption>
      </div>
    </figure>
  )
}

/** 仕様の早見表。せまい所では縦に、広い所では横一列に並べる */
export function SpecStrip({ specs }: { specs: Anatomy["specs"] }) {
  return (
    <div className="@container">
      <dl className="grid divide-y divide-border rounded-2xl bg-card ring-1 ring-border @3xl:auto-cols-fr @3xl:grid-flow-col @3xl:divide-x @3xl:divide-y-0">
        {specs.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between gap-4 px-5 py-3.5 @3xl:block @3xl:py-5 @5xl:px-6">
            <dt className="shrink-0 text-sm font-bold text-accent">{s.label}</dt>
            <dd className="jp text-right text-base font-black leading-snug text-primary @3xl:mt-1.5 @3xl:text-left @5xl:text-lg">{jp(s.value)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** 看板のページに置く、図解の区画（見出し＋図解＋仕様＋材料だけ欲しい人への案内） */
export function AnatomySection({ data, moreHref }: { data: Anatomy; moreHref?: string }) {
  return (
    <section id="anatomy" aria-labelledby="anatomy-heading" className="scroll-mt-24 bg-card">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <SectionHeading id="anatomy-heading" title={data.title} lead={data.lead} />
        <AnatomyFigure data={data} className="mt-8 md:mt-10" />
        <div className="mt-8 md:mt-10">
          <SpecStrip specs={data.specs} />
        </div>
        {(data.ec || moreHref) && (
          <div className="mt-6 flex flex-col gap-3 text-base sm:flex-row sm:flex-wrap sm:gap-x-8">
            {moreHref && (
              <Link href={moreHref} className="inline-flex items-center gap-1.5 font-bold text-primary underline underline-offset-4 hover:text-accent">
                この看板をくわしく見る
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            {data.ec && <EcTextLink ecKey={data.ec} place={`anatomy:${data.slug}`} />}
          </div>
        )}
      </div>
    </section>
  )
}

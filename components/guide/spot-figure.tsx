import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { Jp, jp } from "@/components/site/jp"
import { SPOT_FIGURES } from "@/data/article-figures"

/** 1枚の絵の上に番号を置いて「どこに、何が付くか」を見せる図（記事では [[spots:名前]]） */
export function SpotFigure({ name }: { name: string }) {
  const f = SPOT_FIGURES[name]
  if (!f) return null
  return (
    <div className="my-10">
      <div className="relative -mx-4 overflow-hidden bg-muted sm:mx-0 sm:rounded-3xl" style={{ aspectRatio: f.ratio }}>
        <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
        {f.spots.map((s, i) => (
          <span
            key={s.name}
            aria-hidden="true"
            style={{ left: `${s.pin.x}%`, top: `${s.pin.y}%` }}
            className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-lg font-black leading-none tracking-normal text-accent-foreground shadow-lg ring-[3px] ring-white md:h-11 md:w-11 md:text-2xl"
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol className="mt-5 grid gap-x-8 border-t border-border md:grid-cols-2">
        {f.spots.map((s, i) => (
          <li key={s.name} className="flex gap-3.5 border-b border-border py-4 md:odd:last:col-span-2">
            <span aria-hidden="true" className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-base font-black tracking-normal text-accent-foreground">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-lg font-black leading-snug text-primary">
                <Jp>{s.name}</Jp>
              </p>
              <p className="jp mt-1 text-base leading-[1.75] text-foreground">{jp(s.role)}</p>
              <p className="jp mt-1 text-base font-bold leading-[1.75] text-primary">{jp(s.spec)}</p>
              {s.link && (
                <Link href={s.link.href} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
                  {s.link.label}
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

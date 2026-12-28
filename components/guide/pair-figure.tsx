import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { jp } from "@/components/site/jp"
import { PAIR_FIGURES } from "@/data/article-figures"

/** 2枚を並べて見くらべる図（記事では [[pair:名前]]）。スマホは縦に並べる */
export function PairFigure({ name }: { name: string }) {
  const f = PAIR_FIGURES[name]
  if (!f) return null
  return (
    <div className="my-10">
      <ul className="grid gap-6 md:grid-cols-2 md:gap-4">
        {f.shots.map((s, i) => (
          <li key={s.label}>
            <figure>
              <div className={`relative overflow-hidden rounded-2xl bg-muted ${f.square ? "aspect-square" : "aspect-[4/3]"}`}>
                <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 46vw, 94vw" className="object-cover" />
                <span
                  className={`absolute left-3 rounded-full px-4 py-1.5 text-base font-black leading-normal shadow-lg ${f.labelAt === "bottom" ? "bottom-3" : "top-3"} ${
                    i === 0 ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              <figcaption className="jp mt-3 text-base leading-[1.8] text-foreground">{jp(s.text)}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {f.link && (
        <Link href={f.link.href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
          {f.link.label}
          <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

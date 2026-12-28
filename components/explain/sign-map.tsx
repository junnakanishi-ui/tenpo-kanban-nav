import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { DRESS_SET } from "@/data/sign-explain"
import { SIGN_SPOTS, spotPrice } from "@/data/sign-map"
import { signTypePath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

/** お店の絵の上に、看板の番号と金額を置いた図。横（スマホは下）に、役目と行き先を並べる */
export function SignMap({ className = "" }: { className?: string }) {
  return (
    <div className={`@container ${className}`.trim()}>
     <div className="grid gap-6 @4xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @4xl:items-center @4xl:gap-12">
      <div className="relative -mx-4 aspect-[4/3] overflow-hidden bg-muted sm:mx-0 sm:rounded-3xl">
        <Image src={DRESS_SET.day.src} alt={DRESS_SET.day.alt} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
        {SIGN_SPOTS.map((s, i) => (
          <span
            key={s.slug}
            aria-hidden="true"
            style={{ left: `${s.pin.x}%`, top: `${s.pin.y}%` }}
            className="on-light absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white py-1 pl-1 pr-3 text-[15px] font-black leading-none text-[#12233f] shadow-lg md:gap-2 md:py-1.5 md:pl-1.5 md:pr-4 md:text-xl"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[15px] tracking-normal text-accent-foreground md:h-9 md:w-9 md:text-lg">{i + 1}</span>
            {spotPrice(s.slug)}
          </span>
        ))}
      </div>
      <ol className="divide-y divide-border border-y border-border">
        {SIGN_SPOTS.map((s, i) => (
          <li key={s.slug} className="flex gap-4 py-4 md:py-5">
            <span aria-hidden="true" className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-base font-black tracking-normal text-accent-foreground">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <Link href={signTypePath(s.slug)} className="group flex items-baseline justify-between gap-3">
                <span className="min-w-0">
                  <span className="block text-base font-bold leading-snug text-accent">{s.place}</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-lg font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
                    <Jp>{s.name}</Jp>
                    <ArrowRight className="h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
                  </span>
                </span>
                <span className="shrink-0 whitespace-nowrap text-lg font-black text-primary md:text-xl">{spotPrice(s.slug)}</span>
              </Link>
              <p className="mt-1 text-base leading-[1.75] text-foreground">{s.role}</p>
              {s.others.length > 0 && (
                <p className="mt-1 text-base leading-[1.75] text-foreground">
                  ほかに
                  {s.others.map((o, n) => (
                    <span key={o.slug}>
                      {n > 0 && "、"}
                      <Link href={signTypePath(o.slug)} className="mx-0.5 font-bold text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                        {o.name}
                      </Link>
                      （{spotPrice(o.slug)}）
                    </span>
                  ))}
                  も。
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
     </div>
    </div>
  )
}

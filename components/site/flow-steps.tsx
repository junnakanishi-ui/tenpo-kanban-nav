import Image from "next/image"
import type { ReactNode } from "react"

export type FlowStep = {
  /** 省略すると 01, 02… を順に振る */
  n?: string
  title: ReactNode
  desc: ReactNode
  img: { src: string; alt: string }
  /** 目安の時間・補足（例：翌営業日まで） */
  time?: string
  /** 説明の下に出す補足（タグなど） */
  extra?: ReactNode
}

/**
 * 流れ・手順を「番号＋大きな写真＋説明」の横長の行で見せる。
 * 小さなカードを横に4〜5枚並べない（写真が小さくなり、読みにくくなるため）。
 */
export function FlowSteps({ steps, className = "" }: { steps: FlowStep[]; className?: string }) {
  return (
    <ol className={`mx-auto max-w-5xl space-y-4 md:space-y-5 ${className}`.trim()}>
      {steps.map((s, i) => {
        const n = s.n ?? String(i + 1).padStart(2, "0")
        return (
          <li
            key={n}
            className="overflow-hidden rounded-3xl bg-card ring-1 ring-border md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
          >
            <div className="relative aspect-[16/9] bg-muted md:aspect-auto md:min-h-[230px]">
              <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 768px) 420px, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-6 md:px-9 md:py-8">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="flex items-baseline gap-2 text-accent">
                  <span className="text-[13px] font-bold tracking-[0.18em]">STEP</span>
                  <span className="text-4xl font-black leading-none tracking-normal">{n}</span>
                </span>
                {s.time && <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{s.time}</span>}
              </p>
              <h3 className="mt-3 text-xl font-black text-primary md:text-2xl">{s.title}</h3>
              <p className="mt-3 text-base text-foreground">{s.desc}</p>
              {s.extra && <div className="mt-3">{s.extra}</div>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

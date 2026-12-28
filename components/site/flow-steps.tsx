import Image from "next/image"
import type { ReactNode } from "react"

export type FlowStep = {
  /** 省略すると 1, 2… を順に振る */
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
 * 流れ・手順を「番号＋写真＋説明」の行で見せる。PCは大きな写真の横長の行、
 * スマホは写真を題名の横に小さく置いて、全体の流れをひと目で追えるようにする。
 * 小さなカードを横に4〜5枚並べない（写真が小さくなり、読みにくくなるため）。
 */
export function FlowSteps({ steps, className = "" }: { steps: FlowStep[]; className?: string }) {
  return (
    <ol className={`mx-auto max-w-5xl space-y-3 md:space-y-5 ${className}`.trim()}>
      {steps.map((s, i) => {
        const n = (s.n ?? String(i + 1)).replace(/^0+/, "")
        return (
          <li
            key={n}
            className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-4 rounded-2xl bg-card p-4 ring-1 ring-border md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-stretch md:gap-x-0 md:overflow-hidden md:rounded-3xl md:p-0"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted md:row-span-2 md:aspect-auto md:min-h-[230px] md:rounded-none">
              <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 768px) 420px, 104px" className="object-cover" />
            </div>
            <div className="md:self-end md:px-9 md:pt-8">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 md:gap-x-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-lg font-black leading-none tracking-normal text-accent-foreground md:h-10 md:w-10 md:text-xl">{n}</span>
                {s.time && <span className="rounded-full bg-secondary px-3 py-0.5 text-[15px] font-bold text-primary md:px-3.5 md:py-1">{s.time}</span>}
              </p>
              <h3 className="mt-1.5 text-lg font-black leading-snug text-primary md:mt-3 md:text-2xl">{s.title}</h3>
            </div>
            <div className="col-span-2 mt-3 md:col-span-1 md:col-start-2 md:mt-0 md:px-9 md:pb-8 md:pt-3">
              <p className="text-base leading-[1.85] text-foreground md:text-[17px]">{s.desc}</p>
              {s.extra && <div className="mt-3">{s.extra}</div>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

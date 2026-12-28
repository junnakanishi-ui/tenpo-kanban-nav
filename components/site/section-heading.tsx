import type { ReactNode } from "react"
import { Jp, jp } from "@/components/site/jp"

type Props = {
  id: string
  title: string
  lead?: ReactNode
  /** 濃い背景の上に置くとき */
  dark?: boolean
  /** 既定は左揃え。短い見出しだけの区画や、ページの締めくくりだけ center にする */
  align?: "left" | "center"
  /** 見出しの右（スマホでは下）に置くリンクやボタン */
  action?: ReactNode
  className?: string
}

/** セクションの見出し（大見出し＋短い説明）。文節の途中では改行しない。英字の小見出しは付けない */
export function SectionHeading({ id, title, lead, dark, align = "left", action, className = "" }: Props) {
  const center = align === "center"
  const text = (
    <div className={center ? "mx-auto max-w-3xl text-center" : ""}>
      <h2 id={id} className={`text-[1.625rem] font-black leading-[1.4] md:text-4xl ${dark ? "text-primary-foreground" : "text-primary"}`}>
        <Jp>{title}</Jp>
      </h2>
      {lead && (
        <p className={`jp mt-4 max-w-3xl text-base [text-wrap:pretty] md:text-[17px] ${dark ? "text-primary-foreground/90" : "text-foreground"}`}>
          {jp(lead)}
        </p>
      )}
    </div>
  )
  if (!action) return className ? <div className={className}>{text}</div> : text
  return (
    <div className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10 ${className}`.trim()}>
      {text}
      <div className="shrink-0">{action}</div>
    </div>
  )
}

type SplitProps = Omit<Props, "align" | "action" | "className"> & {
  children: ReactNode
  /** 見出しの下に置くもの（写真・ボタンなど） */
  aside?: ReactNode
  /** 見出しの列の広さ */
  ratio?: "4/8" | "5/7"
  /** 見出しの列をスクロールに追従させる */
  sticky?: boolean
}

/** 左に見出し、右に内容を置く区画。カードの一覧が続くページに変化をつけたいときに使う */
export function SplitSection({ id, title, lead, dark, children, aside, ratio = "4/8", sticky = true }: SplitProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
      <div className={ratio === "5/7" ? "lg:col-span-5" : "lg:col-span-4"}>
        <div className={sticky ? "lg:sticky lg:top-28" : ""}>
          <h2 id={id} className={`text-[1.625rem] font-black leading-[1.4] md:text-[2rem] lg:max-xl:text-[1.75rem] ${dark ? "text-primary-foreground" : "text-primary"}`}>
            <Jp>{title}</Jp>
          </h2>
          {lead && (
            <p className={`jp mt-4 text-base [text-wrap:pretty] ${dark ? "text-primary-foreground/90" : "text-foreground"}`}>{jp(lead)}</p>
          )}
          {aside && <div className="mt-6">{aside}</div>}
        </div>
      </div>
      <div className={ratio === "5/7" ? "lg:col-span-7" : "lg:col-span-8"}>{children}</div>
    </div>
  )
}

"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowDown, ArrowRight, Check, Minus, Plus } from "lucide-react"
import { Jp, jp } from "@/components/site/jp"
import { LineButton } from "@/components/site/line-button"
import { toTaxIncluded } from "@/data/pricing-rules"
import { cn } from "@/lib/utils"

/**
 * 料金計算（看板ページ12種類すべて）で共通に使う部品。
 * ・選択肢はできるだけ写真で見せる。スマホでは写真を左に置いた1行、PCでは写真を上に置いた列にする。
 * ・金額はすべて税込で出す（追加料金の表示も合計と同じ税込）。
 */

export const yen = (n: number) => `¥${n.toLocaleString()}`
/** 税抜の追加料金を「＋¥880」の形にする */
export const extraFee = (exTax: number, from = false) => (exTax > 0 ? `＋${yen(toTaxIncluded(exTax))}${from ? "〜" : ""}` : undefined)

export function SimulatorShell({ total, result, children }: { total: string; result: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20.5rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_24.5rem] xl:gap-8">
      <div className="overflow-clip rounded-3xl bg-card">
        {/* スマホ：選んでいる間も、いまの金額と見積もりへの近道が見えるようにする */}
        <div className="sticky top-16 z-20 flex items-center justify-between gap-3 bg-accent py-2 pl-5 pr-3 text-accent-foreground lg:hidden">
          <p className="leading-none" aria-live="polite">
            <span className="block text-[14px] font-bold leading-snug">いまの金額（税込）</span>
            <span className="block text-[1.5rem] font-black leading-tight tabular-nums">{total}</span>
          </p>
          <a href="#sim-result" className="inline-flex min-h-11 items-center gap-1 rounded-full bg-primary px-4 text-[15px] font-bold text-primary-foreground">
            見積もりへ
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <ol className="divide-y divide-border [counter-reset:sim]">{children}</ol>
      </div>
      <div id="sim-result" className="scroll-mt-20 lg:sticky lg:top-24">
        {result}
      </div>
    </div>
  )
}

export function Step({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <li className="px-5 py-8 [counter-increment:sim] md:px-8 md:py-10">
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-[17px] font-black text-primary-foreground before:content-[counter(sim)]"
        />
        <div className="min-w-0">
          <h3 className="text-[1.1875rem] font-black leading-[1.5] text-primary md:text-[1.375rem]">
            <Jp>{title}</Jp>
          </h3>
          {lead ? <p className="jp mt-1 text-[15px] leading-[1.75] text-foreground md:text-base">{jp(lead)}</p> : null}
        </div>
      </div>
      <div className="mt-5 space-y-4 md:mt-6">{children}</div>
    </li>
  )
}

/** 小見出し（1つの手順の中に2つの選択があるとき） */
export function SubLabel({ children }: { children: ReactNode }) {
  return <p className="pt-1 text-base font-black text-primary">{children}</p>
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-[1.75] text-foreground">{children}</p>
}

function Mark({ on, square }: { on: boolean; square?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mt-[3px] flex h-[22px] w-[22px] shrink-0 items-center justify-center ring-2",
        square ? "rounded-md" : "rounded-full",
        on ? "bg-primary text-primary-foreground ring-primary" : "bg-card ring-[#8a99ab]",
      )}
    >
      {on ? <Check className="h-4 w-4" strokeWidth={3.5} /> : null}
    </span>
  )
}

export type PhotoOption<V extends string> = {
  value: V
  label: string
  text?: string
  /** 「＋¥880」のような追加料金 */
  extra?: string
  /** 「定番」など、選ぶ手がかりになる短い言葉 */
  tag?: string
  image?: { src: string; alt: string }
  /** 写真のかわりに出す絵（人と並べた大きさの図など） */
  figure?: ReactNode
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="inline-block whitespace-nowrap rounded-md bg-accent px-2 text-[14px] font-bold leading-[1.7] text-accent-foreground">{children}</span>
}

// キーボードで選んでいるときだけ枠を出す（指やマウスで押したあとに枠が残らないように）
const FOCUS = "has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"

function OptionBody({ option, active, square, stacked }: { option: PhotoOption<string>; active: boolean; square?: boolean; stacked: boolean }) {
  const picture = Boolean(option.image || option.figure)
  return (
    <>
      {option.figure ? <span className="relative block w-[40%] shrink-0 overflow-hidden bg-[#dfeaf6] sm:aspect-[3/2] sm:w-full">{option.figure}</span> : null}
      {option.image ? (
        <span className={cn("relative block shrink-0 overflow-hidden bg-secondary", stacked ? "w-[36%] sm:aspect-[3/2] sm:w-full" : "w-[36%] sm:w-52")}>
          <Image src={option.image.src} alt={option.image.alt} fill sizes={stacked ? "(min-width: 1024px) 260px, (min-width: 640px) 33vw, 36vw" : "(min-width: 640px) 208px, 36vw"} className="object-cover" />
        </span>
      ) : null}
      <span className={cn("flex min-w-0 flex-1 items-start gap-2.5 p-3.5 md:p-4 lg:max-xl:gap-2 lg:max-xl:p-3", picture && !stacked && "sm:py-6 md:px-6", picture ? "min-h-[6.5rem]" : "items-center py-4")}>
        <Mark on={active} square={square} />
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-x-2 text-base font-black leading-[1.55] text-primary md:text-[17px]">
            <span>
              <Jp>{option.label}</Jp>
            </span>
            {option.tag ? <Tag>{option.tag}</Tag> : null}
          </span>
          {option.text ? <span className="jp mt-0.5 block text-[15px] leading-[1.65] text-foreground">{jp(option.text)}</span> : null}
          {option.extra ? <span className="mt-0.5 block text-base font-black text-accent">{option.extra}</span> : null}
        </span>
      </span>
    </>
  )
}

const optionClass = (active: boolean, stacked: boolean) =>
  cn(
    "flex cursor-pointer overflow-hidden rounded-2xl transition-shadow",
    stacked && "sm:flex-col",
    active ? "bg-secondary ring-[3px] ring-primary" : "bg-card ring-1 ring-[#b9c5d3] hover:ring-2 hover:ring-primary",
    FOCUS,
  )

/** 写真を見て1つ選ぶ */
export function PhotoOptions<V extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  cols = 3,
}: {
  name: string
  legend: string
  options: readonly PhotoOption<V>[]
  value: V
  onChange: (v: V) => void
  cols?: 2 | 3
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className={cn("grid gap-3 sm:gap-4", cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {options.map((o) => {
          const active = o.value === value
          return (
            <label key={o.value} className={optionClass(active, true)}>
              <input type="radio" name={name} value={o.value} checked={active} onChange={() => onChange(o.value)} className="sr-only" />
              <OptionBody option={o} active={active} stacked />
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** 写真つきの「付ける／付けない」（ほかの選択と一緒に使えるもの） */
export function PhotoCheck({ option, checked, onChange }: { option: PhotoOption<string>; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className={optionClass(checked, false)}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
      <OptionBody option={option} active={checked} square stacked={false} />
    </label>
  )
}

/** 数字や短い言葉から1つ選ぶ */
export function ChipOptions<V extends string | number>({
  name,
  legend,
  options,
  value,
  onChange,
  cols = 3,
}: {
  name: string
  legend: string
  options: readonly { value: V; label: string; text?: string; extra?: string; tag?: string; disabled?: boolean }[]
  value: V
  onChange: (v: V) => void
  cols?: 2 | 3
}) {
  // 言葉が長いものは、スマホでは1列にして途中で折り返さないようにする
  const long = options.some((o) => o.label.length > 8 || (o.text?.length ?? 0) > 13)
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className={cn("grid gap-2.5", long || cols === 2 ? "grid-cols-1" : "grid-cols-2", cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {options.map((o) => {
          const active = o.value === value
          return (
            <label
              key={String(o.value)}
              className={cn(
                "flex min-h-[3.25rem] flex-col justify-center rounded-xl px-4 py-2.5",
                o.disabled ? "cursor-not-allowed bg-muted opacity-60" : "cursor-pointer",
                active ? "bg-secondary ring-[3px] ring-primary" : "bg-card ring-1 ring-[#b9c5d3]",
                !active && !o.disabled && "hover:ring-2 hover:ring-primary",
                FOCUS,
              )}
            >
              <input type="radio" name={name} value={String(o.value)} checked={active} disabled={o.disabled} onChange={() => onChange(o.value)} className="sr-only" />
              <span className="flex flex-wrap items-center gap-x-2 text-base font-black leading-snug text-primary md:text-[17px]">
                <span>
                  <Jp>{o.label}</Jp>
                </span>
                {o.tag ? <Tag>{o.tag}</Tag> : null}
              </span>
              {o.text ? <span className="jp block text-[15px] leading-[1.6] text-foreground">{jp(o.text)}</span> : null}
              {o.extra ? <span className="block text-base font-black text-accent">{o.extra}</span> : null}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** − 3 ＋ で数を選ぶ */
export function CountInput({ label, value, unit, min = 1, max = 200, onChange }: { label: string; value: number; unit: string; min?: number; max?: number; onChange: (n: number) => void }) {
  const set = (n: number) => onChange(Math.min(max, Math.max(min, n)))
  const btn =
    "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-card text-primary ring-2 ring-primary transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-35"
  return (
    <div className="flex items-center gap-4">
      <button type="button" className={btn} onClick={() => set(value - 1)} disabled={value <= min} aria-label={`${label}を減らす`}>
        <Minus className="h-5 w-5" aria-hidden="true" />
      </button>
      <span className="flex min-w-[6.5rem] items-baseline justify-center gap-1.5" aria-live="polite">
        <span className="text-[2.25rem] font-black leading-none tabular-nums text-primary">{value}</span>
        <span className="text-base font-bold text-primary">{unit}</span>
      </span>
      <button type="button" className={btn} onClick={() => set(value + 1)} disabled={value >= max} aria-label={`${label}を増やす`}>
        <Plus className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  )
}

export type Choice = "only" | "install"

type ResultProps = {
  /** 計測用の場所名 */
  location: string
  rows: { label: string; value: string }[]
  choice: Choice
  onChoice: (c: Choice) => void
  only: number
  /** 取り付けまでの合計。取り付けのない看板（置くだけ・送るだけ）では渡さない */
  install?: number
  /** 取り付け費（税込） */
  installFee?: number
  installText?: string
  onlyFrom?: boolean
  /** この組み合わせでは作れないとき */
  invalid?: boolean
  href: string
  notes: readonly string[]
}

export function ResultPanel({ location, rows, choice, onChoice, only, install, installFee = 0, installText, onlyFrom, invalid, href, notes }: ResultProps) {
  const cards: { id: Choice; title: string; text: string; amount: number; from: boolean }[] =
    install == null
      ? []
      : [
          { id: "only", title: "作るだけ（製作のみ）", text: "ご自身や、知り合いの業者さんが取り付け", amount: only, from: Boolean(onlyFrom) },
          { id: "install", title: "取り付けまで頼む", text: `職人がうかがいます。${installText ?? "取り付け費"} ${yen(installFee)}〜を含む金額`, amount: install, from: true },
        ]
  return (
    <div className="rounded-3xl bg-card p-5 md:p-7 lg:max-xl:p-5">
      <h3 className="text-[1.1875rem] font-black leading-snug text-primary md:text-[1.375rem]">お見積もりの目安</h3>
      {install == null ? (
        <div className="mt-5 rounded-2xl bg-secondary p-4">
          <p className="text-base font-black text-primary">合計の目安</p>
          <p className="mt-0.5 text-[2.125rem] font-black leading-tight tabular-nums text-primary">
            {yen(only)}
            {onlyFrom ? <span className="text-xl">〜</span> : null}
            <span className="ml-1.5 text-[15px] font-bold">税込</span>
          </p>
        </div>
      ) : null}
      <fieldset className={cn("mt-5", install == null && "hidden")}>
        <legend className="text-base font-black text-primary">どこまで頼みますか？</legend>
        <div className="mt-2.5 space-y-3">
          {cards.map((c) => {
            const active = c.id === choice
            return (
              <label key={c.id} className={cn("flex cursor-pointer items-start gap-3 rounded-2xl p-4", active ? "bg-secondary ring-[3px] ring-primary" : "bg-card ring-1 ring-[#b9c5d3] hover:ring-2 hover:ring-primary", FOCUS)}>
                <input type="radio" name={`${location}-choice`} value={c.id} checked={active} onChange={() => onChoice(c.id)} className="sr-only" />
                <Mark on={active} />
                <span className="min-w-0">
                  <span className="block text-base font-black leading-snug text-primary md:text-[17px]">{c.title}</span>
                  <span className="mt-1 block text-[1.875rem] font-black leading-tight tabular-nums text-primary">
                    {invalid ? "—" : yen(c.amount)}
                    {!invalid && c.from ? <span className="text-xl">〜</span> : null}
                    <span className="ml-1.5 text-[15px] font-bold">税込</span>
                  </span>
                  <span className="jp mt-1 block text-[15px] leading-[1.65] text-foreground">{jp(c.text)}</span>
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {invalid ? (
        <p className="mt-5 rounded-2xl bg-secondary p-4 text-[15px] font-bold leading-[1.75] text-primary">この組み合わせは作れません。大きさか、板の厚みを選び直してください。</p>
      ) : (
        <Link
          href={href}
          data-loc={`${location}-result`}
          className="mt-5 flex min-h-[3.75rem] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-[17px] font-black text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
        >
          この内容で見積もりを頼む
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </Link>
      )}
      <p className="mt-2.5 text-center text-[15px] leading-[1.7] text-foreground">
        <Jp>無料です。翌営業日までに正式な金額をお返事します。</Jp>
      </p>
      <LineButton label="LINEで聞いてみる" location={`${location}-result`} className="mt-3 w-full" />

      {/* 金額とボタンを先に出し、選んだ内容はその下に（PCでは横についてくる欄なので、ボタンが画面の下に隠れないように） */}
      <p className="mt-6 text-base font-black text-primary">選んだ内容</p>
      <dl className="mt-2 divide-y divide-border border-y border-border">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between gap-4 py-2 text-[15px] md:text-base">
            <dt className="shrink-0 text-foreground">{r.label}</dt>
            <dd className="text-right font-bold text-primary">{r.value}</dd>
          </div>
        ))}
      </dl>

      <details className="group mt-4 rounded-2xl bg-secondary px-4 py-3.5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-bold text-primary [&::-webkit-details-marker]:hidden md:text-base">
          この金額に含まれないもの・ご注意
          <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
        </summary>
        <ul className="mt-3 space-y-2 text-[15px] leading-[1.75] text-foreground">
          {notes.map((n) => (
            <li key={n} className="flex gap-2">
              <span aria-hidden="true">・</span>
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}

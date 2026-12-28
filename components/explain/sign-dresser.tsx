"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight, Moon, Sun } from "lucide-react"
import { Jp } from "@/components/site/jp"
import { trackEvent } from "@/lib/analytics"

type Shot = { src: string; alt: string }

export type DresserItem = {
  slug: string
  name: string
  what: string
  goodFor?: string
  night?: string
  /** 製作だけの価格 */
  price?: string
  /** 取り付けまで頼んだ価格 */
  total?: string
  leadTime?: string
  day: Shot
  dark: Shot
  /** くわしいページ。無いときは相談ボタンだけ出す */
  href?: string
  contactHref: string
}

type Props = {
  items: DresserItem[]
  /** 最初に選んでおく看板 */
  initial: string
  location: string
  /** 夜の写真から見せる（光る看板の話をするとき） */
  startNight?: boolean
}

/**
 * 看板の着せ替え。看板を選ぶと、同じお店の写真がその看板を付けた姿に変わる。
 * 右（スマホは下）に「どんな看板か・いくらか・いつ届くか」を、専門用語なしで出す。
 */
export function SignDresser({ items, initial, location, startNight = false }: Props) {
  const [current, setCurrent] = useState(initial)
  const [night, setNight] = useState(startNight)
  // 一度見た写真は残しておき、切り替えのときに白く抜けないようにする
  const [seen, setSeen] = useState<string[]>([`${initial}-${startNight ? "night" : "day"}`])

  const item = items.find((i) => i.slug === current) ?? items[0]
  const activeKey = `${item.slug}-${night ? "night" : "day"}`

  const show = (slug: string, dark: boolean) => {
    const key = `${slug}-${dark ? "night" : "day"}`
    setCurrent(slug)
    setNight(dark)
    setSeen((s) => (s.includes(key) ? s : [...s, key]))
  }

  const shots = items.flatMap((i) => [
    { key: `${i.slug}-day`, ...i.day },
    { key: `${i.slug}-night`, ...i.dark },
  ])

  return (
    <div className="@container">
     <div className="grid gap-5 @4xl:grid-cols-12 @4xl:gap-x-10 @4xl:gap-y-6">
      {/* 写真 */}
      <div className="@4xl:col-span-8">
        <div className="relative -mx-4 aspect-[4/3] overflow-hidden bg-primary sm:mx-0 sm:rounded-3xl">
          {shots
            .filter((s) => seen.includes(s.key))
            .map((s) => (
              <Image
                key={s.key}
                src={s.src}
                alt={s.key === activeKey ? s.alt : ""}
                aria-hidden={s.key !== activeKey}
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${s.key === activeKey ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          <div role="group" aria-label="時間帯" className="absolute right-3 top-3 flex rounded-full bg-primary/85 p-1 md:right-5 md:top-5">
            {[
              { dark: false, label: "昼", Icon: Sun },
              { dark: true, label: "夜", Icon: Moon },
            ].map(({ dark, label, Icon }) => (
              <button
                key={label}
                type="button"
                aria-pressed={night === dark}
                onClick={() => {
                  show(item.slug, dark)
                  trackEvent("dresser_time", { location, time: dark ? "night" : "day", sign: item.slug })
                }}
                className={`inline-flex min-h-11 min-w-[4.5rem] items-center justify-center gap-1.5 rounded-full px-4 text-base font-bold transition-colors ${
                  night === dark ? "bg-accent text-accent-foreground" : "text-primary-foreground hover:bg-primary-foreground/15"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 看板を選ぶ */}
      <div role="group" aria-label="看板を選ぶ" className="order-none flex flex-wrap gap-2 @4xl:order-last @4xl:col-span-12 @4xl:gap-2.5">
        {items.map((i) => (
          <button
            key={i.slug}
            type="button"
            aria-pressed={i.slug === item.slug}
            onClick={() => {
              show(i.slug, night)
              trackEvent("dresser_select", { location, sign: i.slug })
            }}
            className={`min-h-11 rounded-full px-4 text-sm font-bold ring-1 transition-colors ${
              i.slug === item.slug
                ? "bg-primary text-primary-foreground ring-primary"
                : "bg-card text-primary ring-border hover:bg-secondary hover:ring-primary/40"
            }`}
          >
            {i.name}
          </button>
        ))}
      </div>

      {/* 選んだ看板の説明 */}
      <div aria-live="polite" className="flex flex-col @4xl:col-span-4">
        <h3 className="text-2xl font-black text-primary md:text-[1.75rem]">
          <Jp>{item.name}</Jp>
        </h3>
        <p className="mt-3 text-base leading-[1.85] text-foreground">{item.what}</p>
        {night && item.night && (
          <p className="mt-3 rounded-xl bg-primary px-4 py-3 text-sm leading-relaxed text-primary-foreground">
            <span className="font-bold text-accent">夜は、</span>
            {item.night}
          </p>
        )}
        {item.goodFor && !night && (
          <p className="mt-3 text-base leading-[1.85] text-foreground">
            <span className="font-bold text-primary">向いているのは、</span>
            {item.goodFor}。
          </p>
        )}
        {item.price && (
          <dl className="mt-5 divide-y divide-border border-y border-border">
            {[
              { label: "製作だけなら", value: item.price },
              { label: "取り付けまで", value: item.total },
              { label: "届くまで", value: item.leadTime },
            ].map(
              (r) =>
                r.value && (
                  <div key={r.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="shrink-0 text-sm font-bold text-accent">{r.label}</dt>
                    <dd className="text-right text-base font-black leading-snug text-primary">
                      <Jp>{r.value}</Jp>
                    </dd>
                  </div>
                ),
            )}
          </dl>
        )}
        <div className="mt-6 flex flex-col gap-3 @4xl:mt-auto @4xl:pt-6">
          <Link
            href={item.contactHref}
            data-loc={`dresser:${location}:${item.slug}`}
            className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
          >
            この看板で無料見積もり
            <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
          </Link>
          {item.href && (
            <Link href={item.href} className="inline-flex min-h-11 items-center justify-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
              {item.name}をくわしく見る
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
     </div>
    </div>
  )
}

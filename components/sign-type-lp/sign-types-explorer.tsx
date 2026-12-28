"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { Jp } from "@/components/site/jp"
import { getPriceRow } from "@/data/price-guide"
import {
  signTypes,
  USE_CATEGORY_LABELS,
  PRICE_CATEGORY_LABELS,
  USE_CATEGORY_ORDER,
  PRICE_CATEGORY_ORDER,
  type UseCategory,
  type PriceCategory,
  type SignType,
} from "@/data/signTypes"

type UseFilter = UseCategory | "all"
type PriceFilter = PriceCategory | "all"

export function SignTypesExplorer() {
  const [selectedUse, setSelectedUse] = useState<UseFilter>("all")
  const [selectedPrice, setSelectedPrice] = useState<PriceFilter>("all")

  const filtered = useMemo(() => {
    return signTypes.filter((s) => {
      const useOk = selectedUse === "all" || s.useCategories.includes(selectedUse)
      const priceOk = selectedPrice === "all" || s.priceCategory === selectedPrice
      return useOk && priceOk
    })
  }, [selectedUse, selectedPrice])

  const reset = () => {
    setSelectedUse("all")
    setSelectedPrice("all")
  }

  const filters = [
    { label: "使いみち", all: selectedUse === "all", onAll: () => setSelectedUse("all"), options: USE_CATEGORY_ORDER.map((k) => ({ key: k, label: USE_CATEGORY_LABELS[k], active: selectedUse === k, onClick: () => setSelectedUse(k) })) },
    { label: "予算", all: selectedPrice === "all", onAll: () => setSelectedPrice("all"), options: PRICE_CATEGORY_ORDER.map((k) => ({ key: k, label: PRICE_CATEGORY_LABELS[k], active: selectedPrice === k, onClick: () => setSelectedPrice(k) })) },
  ]

  return (
    <div>
      <div className="space-y-5">
        {filters.map((f) => (
          <div key={f.label} className="gap-6 md:flex md:items-center">
            <p className="w-24 shrink-0 text-[17px] font-black text-primary">{f.label}</p>
            <div className="mt-2 flex flex-wrap gap-2.5 md:mt-0">
              <FilterButton active={f.all} onClick={f.onAll} label="すべて" />
              {f.options.map((o) => (
                <FilterButton key={o.key} active={o.active} onClick={o.onClick} label={o.label} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-base font-bold text-primary" aria-live="polite">
        {filtered.length === signTypes.length ? `全部で${signTypes.length}種類` : `${signTypes.length}種類のうち、${filtered.length}種類`}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-5 rounded-3xl bg-card p-7 ring-1 ring-border md:p-10">
          <p className="text-lg font-black leading-snug text-primary">この組み合わせに合う看板は、ありませんでした。</p>
          <p className="mt-2 text-base leading-[1.8] text-foreground">予算や使いみちを変えてみてください。写真を送っていただければ、できる方法を一緒に考えます。</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex min-h-[3.25rem] items-center rounded-full bg-primary px-7 text-base font-bold text-primary-foreground"
          >
            ぜんぶ表示に戻す
          </button>
        </div>
      ) : (
        <ul className="mt-5 grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3">
          {filtered.map((sign) => (
            <li key={sign.slug}>
              <SignCard sign={sign} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function FilterButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center rounded-full px-5 text-base font-bold transition ${
        active ? "bg-primary text-primary-foreground" : "bg-card text-primary ring-1 ring-primary/25 hover:ring-primary"
      }`}
    >
      {label}
    </button>
  )
}

/** スマホは写真を左に置いた行、それより広い画面は写真を上に大きく */
function SignCard({ sign }: { sign: SignType }) {
  const price = getPriceRow(sign.slug)?.from ?? sign.price
  return (
    <Link href={sign.href} className="group grid grid-cols-[8rem_minmax(0,1fr)] items-start gap-4 sm:block">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-muted sm:aspect-[3/2] sm:rounded-2xl">
        <Image
          src={sign.img || "/placeholder.svg"}
          alt={sign.alt}
          fill
          sizes="(min-width: 1280px) 395px, (min-width: 1024px) 32vw, (min-width: 640px) 47vw, 128px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </span>
      <span className="block min-w-0 sm:mt-4">
        <span className="flex items-center gap-1.5 text-lg font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
          <Jp>{sign.name}</Jp>
          <ArrowRight className="hidden h-5 w-5 shrink-0 text-accent sm:block" aria-hidden="true" />
        </span>
        <span className="mt-0.5 block text-[17px] font-black leading-snug text-accent md:text-lg">{price}</span>
        <span className="mt-1.5 block text-[15px] leading-[1.7] text-foreground md:text-base">{sign.desc}</span>
        <span className="mt-1.5 hidden text-[15px] leading-[1.7] text-foreground sm:block">
          <span className="font-bold text-primary">使いみち　</span>
          {sign.uses.join("・")}
        </span>
      </span>
    </Link>
  )
}

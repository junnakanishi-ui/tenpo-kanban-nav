import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import type { PriceRow } from "@/data/price-guide"
import { signTypes } from "@/data/signTypes"
import { signTypePath } from "@/lib/routes"

const LABEL = "text-[15px] font-bold leading-snug text-foreground"

/**
 * 看板の種類ごとの金額を、写真つきの行で並べる（料金ページ・エリアページ）。
 * スマホで横にスクロールさせないため、表ではなく行で組む。
 */
export function PriceRows({ rows, onTint, className = "" }: { rows: readonly PriceRow[]; /** 水色の背景の上に置くとき */ onTint?: boolean; className?: string }) {
  return (
    <ul className={`divide-y divide-border border-y border-border ${className}`.trim()}>
      {rows.map((r) => {
        const type = signTypes.find((t) => t.slug === r.slug)
        const noWork = r.withInstall.startsWith("—")
        return (
          <li key={r.slug}>
            <Link
              href={signTypePath(r.slug)}
              className="group grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3.5 py-5 md:grid-cols-[11rem_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)_1.5rem] md:gap-x-8 md:py-6"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                {type && (
                  <Image
                    src={type.img}
                    alt={type.alt}
                    fill
                    sizes="(min-width: 768px) 176px, 104px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">{r.name}</span>
                <span className="mt-1 block text-[15px] leading-[1.6] text-foreground md:text-base">{r.note}</span>
                <span className="mt-0.5 block text-[15px] leading-[1.6] text-foreground md:text-base">お届けまで {r.leadTime}</span>
              </span>
              <span className={`col-span-2 grid grid-cols-2 gap-x-4 rounded-xl px-4 py-3 md:contents ${onTint ? "bg-card" : "bg-secondary"}`}>
                <span className="block min-w-0">
                  <span className={`block ${LABEL}`}>看板だけ</span>
                  <span className="mt-0.5 block text-xl font-black leading-tight text-primary md:text-2xl">{r.from}</span>
                </span>
                <span className="block min-w-0">
                  <span className={`block ${LABEL}`}>取り付けまで</span>
                  <span className="mt-0.5 block text-xl font-black leading-tight text-primary md:text-2xl">{r.fromTotal ?? (noWork ? "置くだけ" : r.withInstall)}</span>
                </span>
              </span>
              <ArrowRight className="hidden h-6 w-6 text-accent md:block" aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

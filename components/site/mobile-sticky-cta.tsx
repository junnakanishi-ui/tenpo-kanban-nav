"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail, MessageCircle, Phone } from "lucide-react"
import { SITE_CONTACT } from "@/data/site-contact"
import { ROUTES } from "@/lib/routes"
import { trackEvent } from "@/lib/analytics"

/**
 * スマホ用の固定CTA（全ページ共通）。
 * 電話・LINE・フォームの3択を常に画面下に出し、相談までの距離を最短にする。
 * 問い合わせページではフォーム自体が主役なので非表示にする。
 */
export function MobileStickyCta() {
  const pathname = usePathname()
  if (pathname.startsWith(ROUTES.contact)) return null

  return (
    <div
      role="navigation"
      aria-label="相談・見積もり"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-3 gap-2">
        <li>
          <a
            href={SITE_CONTACT.telHref}
            onClick={() => trackEvent("tel_click", { place: "sticky" })}
            className="flex h-14 flex-col items-center justify-center gap-0.5 rounded-2xl bg-card text-xs font-bold text-primary ring-1 ring-border"
          >
            <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
            電話で相談
          </a>
        </li>
        <li>
          <a
            href={SITE_CONTACT.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("line_click", { place: "sticky" })}
            className="flex h-14 flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#06C755] text-xs font-bold text-white shadow-md"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            LINEで相談
          </a>
        </li>
        <li>
          <Link
            href={ROUTES.contact}
            className="flex h-14 flex-col items-center justify-center gap-0.5 rounded-2xl bg-accent text-xs font-bold text-accent-foreground shadow-md"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            無料見積もり
          </Link>
        </li>
      </ul>
    </div>
  )
}

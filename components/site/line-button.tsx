"use client"

import { MessageCircle } from "lucide-react"
import { SITE_CONTACT } from "@/data/site-contact"
import { trackEvent } from "@/lib/analytics"

type Props = {
  label?: string
  className?: string
  /** 計測用：どの場所のボタンか */
  location?: string
}

/** 公式LINEへのボタン（クリック計測付き） */
export function LineButton({ label = "LINEで相談する", className = "", location }: Props) {
  return (
    <a
      href={SITE_CONTACT.lineUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("line_click", { location: location ?? "unknown" })}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#06C755] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#05a847] ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  )
}

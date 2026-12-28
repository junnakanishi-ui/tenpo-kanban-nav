"use client"

import type { ReactNode } from "react"
import { MessageCircle } from "lucide-react"
import { SITE_CONTACT } from "@/data/site-contact"
import { cn } from "@/lib/utils"
import { trackEvent } from "@/lib/analytics"

/** 公式LINEへのリンク（どの場所から押されたかを計測する）。見た目は自由に付けられる */
export function LineLink({ location, className, children, ariaLabel }: { location: string; className?: string; children: ReactNode; ariaLabel?: string }) {
  return (
    <a
      href={SITE_CONTACT.lineUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackEvent("line_click", { location })}
      className={className}
    >
      {children}
    </a>
  )
}

type Props = {
  label?: string
  className?: string
  /** 計測用：どの場所のボタンか */
  location?: string
}

/** 公式LINEへのボタン（クリック計測付き） */
export function LineButton({ label = "LINEで相談する", className = "", location }: Props) {
  return (
    <LineLink
      location={location ?? "unknown"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-[#06C755] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#05a847]",
        className,
      )}
    >
      <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
      {label}
    </LineLink>
  )
}

"use client"

import type { ReactNode } from "react"
import { SITE_CONTACT } from "@/data/site-contact"
import { trackEvent } from "@/lib/analytics"

/** 電話番号へのリンク（どの場所から電話されたかを計測する） */
export function TelLink({ location, className, children, ariaLabel }: { location: string; className?: string; children: ReactNode; ariaLabel?: string }) {
  return (
    <a href={SITE_CONTACT.telHref} aria-label={ariaLabel} onClick={() => trackEvent("tel_click", { location })} className={className}>
      {children}
    </a>
  )
}

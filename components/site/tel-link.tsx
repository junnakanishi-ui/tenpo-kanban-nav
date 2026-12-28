import type { ReactNode } from "react"
import { SITE_CONTACT } from "@/data/site-contact"

/** 電話番号へのリンク（押された回数は ClickTracker が data-loc ごとに数える） */
export function TelLink({ location, className, children, ariaLabel }: { location: string; className?: string; children: ReactNode; ariaLabel?: string }) {
  return (
    <a href={SITE_CONTACT.telHref} aria-label={ariaLabel} data-loc={location} className={className}>
      {children}
    </a>
  )
}

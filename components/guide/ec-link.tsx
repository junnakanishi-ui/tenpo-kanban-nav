"use client"

import type { ReactNode } from "react"
import { trackEvent } from "@/lib/analytics"

type Props = {
  href: string
  className?: string
  location: string
  children: ReactNode
}

/** 外部EC（サインシティ）へのリンク。クリックを計測する。 */
export function EcLink({ href, className, location, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("ec_click", { location, href })}
      className={className}
    >
      {children}
    </a>
  )
}

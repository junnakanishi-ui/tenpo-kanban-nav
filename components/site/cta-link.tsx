"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { trackEvent } from "@/lib/analytics"

/** 問い合わせ・見積もりへのリンク（どの場所のボタンが押されたかを計測する） */
export function CtaLink({ href, location, className, children }: { href: string; location: string; className?: string; children: ReactNode }) {
  const onClick = () => trackEvent("cta_click", { location, href })
  if (href.startsWith("#")) {
    return (
      <a href={href} onClick={onClick} className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  )
}

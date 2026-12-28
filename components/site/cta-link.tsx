import type { ReactNode } from "react"
import Link from "@/components/site/link"

/** 問い合わせ・見積もりへのリンク（押された回数は ClickTracker が data-loc ごとに数える） */
export function CtaLink({ href, location, className, children }: { href: string; location: string; className?: string; children: ReactNode }) {
  if (href.startsWith("#")) {
    return (
      <a href={href} data-loc={location} className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} data-loc={location} className={className}>
      {children}
    </Link>
  )
}

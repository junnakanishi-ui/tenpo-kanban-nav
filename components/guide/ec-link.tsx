import type { ReactNode } from "react"

type Props = {
  href: string
  className?: string
  location: string
  children: ReactNode
}

/** 看板通販サインシティへのリンク（押された回数は ClickTracker が data-loc ごとに数える） */
export function EcLink({ href, className, location, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-loc={location} className={className}>
      {children}
    </a>
  )
}

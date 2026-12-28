"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { trackEvent } from "@/lib/analytics"
import { rememberButton, rememberPage } from "@/lib/visit-source"

const EC_HOST = "www.trade-sign.com"

/** リンク先から、何のボタンかを決める */
function kindOf(a: HTMLAnchorElement): string | null {
  const href = a.getAttribute("href") ?? ""
  if (href.startsWith("tel:")) return "tel_click"
  if (href.includes("page.line.me") || href.includes("lin.ee")) return "line_click"
  if (a.hostname === EC_HOST) return "ec_click"
  if (a.origin === window.location.origin && a.pathname === "/contact") return "cta_click"
  return null
}

/** ボタンの場所の名前。data-loc が無いリンクは、置かれている区画の id で代用する */
function placeOf(a: HTMLAnchorElement): string {
  const named = a.closest<HTMLElement>("[data-loc]")?.dataset.loc
  if (named) return named
  const area = a.closest<HTMLElement>("section[id], header, footer, nav, aside")
  if (!area) return "other"
  return area.id || area.tagName.toLowerCase()
}

/**
 * 電話・LINE・問い合わせ・サインシティへのリンクが押された回数を、サイト全体でまとめて数える。
 * 新しくボタンを足しても、リンク先が合っていれば自動で数えられる。
 * 場所を区別したいときは、リンク（か、その外側の要素）に data-loc="場所の名前" を付ける。
 */
export function ClickTracker() {
  const pathname = usePathname()

  useEffect(() => {
    rememberPage(pathname)
  }, [pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]")
      if (!a) return
      const kind = kindOf(a)
      if (!kind) return
      const location = placeOf(a)
      const page = window.location.pathname
      if (kind === "cta_click") rememberButton(`${page} の ${location}`)
      trackEvent(kind, kind === "ec_click" ? { location, page, href: a.href } : { location, page })
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  return null
}

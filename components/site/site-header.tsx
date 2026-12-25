"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Mail, Menu, MessageCircle, Phone, X } from "lucide-react"
import { SITE_CONTACT } from "@/data/site-contact"
import { signTypes } from "@/data/signTypes"
import { industries } from "@/data/industries"
import { ROUTES, industryPath } from "@/lib/routes"
import { trackEvent } from "@/lib/analytics"

const NAV_ITEMS = [
  { label: "看板の種類", href: ROUTES.signTypes },
  { label: "業種から選ぶ", href: ROUTES.industries },
  { label: "料金の目安", href: ROUTES.price },
  { label: "製作のみ", href: ROUTES.productionOnly },
  { label: "全国施工", href: ROUTES.installation },
  { label: "看板の知識", href: ROUTES.guide },
  { label: "ご依頼の流れ", href: ROUTES.flow },
  { label: "よくある質問", href: ROUTES.faq },
] as const

const SERVICE_ITEMS = [
  { label: "製作のみのご依頼", href: ROUTES.productionOnly },
  { label: "写真を送って相談", href: ROUTES.photoConsult },
  { label: "看板デザイン制作", href: ROUTES.design },
  { label: "看板の点検", href: ROUTES.inspection },
  { label: "看板の撤去", href: ROUTES.removal },
  { label: "修理・LED交換", href: ROUTES.repair },
  { label: "30秒 看板診断", href: ROUTES.diagnosis },
  { label: "対応エリア（全国）", href: ROUTES.area },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // ページ遷移したらメニューを閉じる
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // メニュー表示中は背面のスクロールを止める
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const readySignTypes = signTypes.filter((s) => s.ready)

  return (
    <>
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-3 px-4 md:px-6 lg:h-[72px]">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="店舗看板ナビ トップへ">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary font-bold text-primary-foreground lg:h-10 lg:w-10"
          >
            看
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-[17px] font-black tracking-[0.06em] text-primary lg:text-xl">店舗看板ナビ</span>
            <span className="mt-1.5 hidden whitespace-nowrap text-[12px] font-bold tracking-[0.08em] text-foreground lg:block">
              看板の製作のみ・全国施工に対応
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2 lg:gap-3">
          <a
            href={SITE_CONTACT.telHref}
            onClick={() => trackEvent("tel_click", { place: "header" })}
            className="hidden items-center gap-2.5 pr-1 lg:flex"
            aria-label={`電話で相談する ${SITE_CONTACT.telDisplay}`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15">
              <Phone className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="whitespace-nowrap text-[22px] font-black tracking-[0.04em] text-primary">{SITE_CONTACT.telDisplay}</span>
              <span className="mt-1 whitespace-nowrap text-[12px] font-bold tracking-[0.06em] text-foreground">受付 {SITE_CONTACT.hours.tel}</span>
            </span>
          </a>
          <a
            href={SITE_CONTACT.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("line_click", { place: "header" })}
            className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#06C755] px-3.5 text-[14px] font-bold leading-none text-white transition-colors hover:bg-[#05a847] lg:h-12 lg:px-5 lg:text-[15px]"
            aria-label="LINEで相談する"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">LINEで相談</span>
            <span className="sm:hidden">LINE</span>
          </a>
          <Link
            href={ROUTES.contact}
            className="hidden h-10 items-center justify-center whitespace-nowrap rounded-full bg-accent px-4 text-[14px] font-bold leading-none text-accent-foreground shadow-sm transition-transform hover:scale-[1.02] sm:inline-flex lg:h-12 lg:px-6 lg:text-[15px]"
          >
            無料で見積もり
          </Link>
          <button
            type="button"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* モバイル／タブレット用メニュー */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-background lg:hidden"
        >
          <div className="mx-auto max-w-content px-4 py-5 pb-28 md:px-6">
            <div className="grid grid-cols-3 gap-2">
              <a
                href={SITE_CONTACT.telHref}
                onClick={() => trackEvent("tel_click", { place: "mobile_menu" })}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-card py-3 text-xs font-bold text-primary ring-1 ring-border"
              >
                <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
                電話で相談
              </a>
              <a
                href={SITE_CONTACT.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("line_click", { place: "mobile_menu" })}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-[#06C755] py-3 text-xs font-bold text-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                LINEで相談
              </a>
              <Link
                href={ROUTES.contact}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-accent py-3 text-xs font-bold text-accent-foreground"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                無料見積もり
              </Link>
            </div>

            <ul className="mt-5 divide-y divide-border rounded-2xl bg-card ring-1 ring-border">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between px-4 py-3.5 text-sm font-bold text-primary"
                  >
                    {item.label}
                    <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs font-bold tracking-widest text-accent">サービス</p>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {SERVICE_ITEMS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="block rounded-xl bg-card px-3 py-2.5 text-sm font-medium text-primary ring-1 ring-border"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs font-bold tracking-widest text-accent">看板の種類</p>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {readySignTypes.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={s.href}
                    className="block rounded-xl bg-card px-3 py-2.5 text-sm font-medium text-primary ring-1 ring-border"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs font-bold tracking-widest text-accent">業種から選ぶ</p>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={industryPath(ind.slug)}
                    className="block rounded-xl bg-card px-3 py-2.5 text-sm font-medium text-primary ring-1 ring-border"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <li>
                <Link href={ROUTES.company}>運営会社</Link>
              </li>
              <li>
                <Link href={ROUTES.privacy}>プライバシーポリシー</Link>
              </li>
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">電話受付：{SITE_CONTACT.hours.tel}</p>
          </div>
        </div>
      )}
    </header>

    {/* PC用ナビ（ヘッダーの下の行。スクロールすると上のバーだけが残る） */}
    <nav aria-label="メインナビゲーション" className="hidden border-b border-border bg-card lg:block">
      <ul className="mx-auto flex max-w-content items-stretch justify-between px-6">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
          return (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center whitespace-nowrap px-1 py-3.5 text-[15px] font-bold leading-none tracking-[0.06em] text-primary transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:transition-colors hover:after:bg-accent/60 xl:text-base ${
                  active ? "after:bg-accent" : "after:bg-transparent"
                }`}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
    </>
  )
}

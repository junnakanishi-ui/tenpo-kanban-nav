import type { Metadata } from "next"

/** 正規ホスト（裸ドメインは www へ 307 リダイレクトされる） */
export const SITE_URL = "https://www.tenpo-kanban-navi.com"
export const SITE_NAME = "店舗看板ナビ"
export const SITE_TAGLINE = "店舗看板の種類・価格・設置方法がはじめてでもわかる"
export const DEFAULT_OG_IMAGE = "/og/default.jpg"

export function absUrl(path: string): string {
  return new URL(path, SITE_URL).toString()
}

type PageMetaInput = {
  title: string
  description: string
  /** 先頭スラッシュから始まるパス（例: /sign-types/channel-letter） */
  path: string
  /** OG画像（public からの絶対パス）。省略時は共通OG画像 */
  image?: string
  imageAlt?: string
  noindex?: boolean
}

/**
 * 全ページ共通の metadata を生成する。
 * canonical / OpenGraph / Twitter カードをまとめて設定する。
 */
export function pageMetadata({ title, description, path, image, imageAlt, noindex }: PageMetaInput): Metadata {
  const url = absUrl(path)
  const img = absUrl(image ?? DEFAULT_OG_IMAGE)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "ja_JP",
      images: [{ url: img, width: 1200, height: 630, alt: imageAlt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

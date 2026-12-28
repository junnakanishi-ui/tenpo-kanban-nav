import type { FaqItem } from "@/components/site/faq-list"

export type GuideCategorySlug =
  | "basics"
  | "cost"
  | "design"
  | "rules"
  | "diy-materials"
  | "opening"
  | "maintenance"

export type GuideCategory = {
  slug: GuideCategorySlug
  name: string
  nameEn: string
  desc: string
  /** 記事一覧ページの title / description */
  meta: { title: string; description: string }
}

export type GuideEcLink = {
  /** 商品名（「◯◯の購入はこちら」に使う短い名前） */
  item: string
  label: string
  href: string
  note: string
  /** 商品の写真（記事の購入案内で大きく見せる） */
  photo?: { src: string; alt: string }
  /** この材料で作る看板（看板の種類の slug）。「◯◯の製作なら」と相談へ案内する */
  sign?: string
}

export type GuideServiceLink = {
  label: string
  href: string
  desc: string
}

export type GuideArticle = {
  /** URL スラッグ（/guide/[slug]） */
  slug: string
  category: GuideCategorySlug
  /** 記事見出し（H1） */
  title: string
  /** <title>。省略時は `${title}｜店舗看板ナビ` */
  metaTitle?: string
  description: string
  /** 狙うキーワード（社内メモ・検索しない） */
  keywords: string[]
  /** YYYY-MM-DD */
  publishedAt: string
  updatedAt?: string
  hero: { src: string; alt: string }
  /** 「この記事でわかること」 */
  summary: string[]
  /**
   * 本文（Markdown のサブセット）
   * 使えるもの: ## / ### 見出し、段落、- 箇条書き、1. 番号付き、| 表 |、> 引用（ポイント枠）、**太字**、[リンク](href)、![alt](src "キャプション")
   * 特殊行: [[cta]] → 相談CTAカード、[[ec]] → EC送客ボックス（ec を指定した記事のみ）
   */
  body: string
  faqs?: FaqItem[]
  related?: {
    signTypes?: string[]
    industries?: string[]
    services?: GuideServiceLink[]
    guides?: string[]
  }
  /** サインシティ（EC）への送客リンク */
  ec?: GuideEcLink[]
  /** ページ末尾 CTA の文言（省略時は共通） */
  cta?: { title: string; subtitle: string; st?: string }
  /** 一覧で目立たせる */
  featured?: boolean
}

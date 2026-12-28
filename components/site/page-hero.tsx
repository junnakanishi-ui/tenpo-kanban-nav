import type { ReactNode } from "react"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight, CheckCircle2, Phone } from "lucide-react"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { FitTitle, jp } from "@/components/site/jp"
import { LineButton } from "@/components/site/line-button"
import { SITE_CONTACT } from "@/data/site-contact"
import { ROUTES } from "@/lib/routes"

export const DEFAULT_HERO_BADGES = ["製作のみも大歓迎", "全国どこでも施工", "見積もり・相談は無料"]

type Cta = { label: string; href: string }

export type PageHeroProps = {
  /** 大見出しの上に出す、ページの主題（例：ウィンドウサイン）。h1 の一部になる */
  kicker?: string
  /**
   * 大見出し。行は \n で区切る。1行は全角13文字前後まで・2行が目安。
   * （行の途中では折り返さず、いちばん長い行が枠に収まる文字サイズで表示される）
   */
  title: string
  /** 見出し直下の説明。2〜3行（80文字前後）に収める。詳しい説明は intro か本文に書く */
  lead: ReactNode
  /** パンくず。トップページだけ省略する */
  breadcrumbs?: { label: string; href?: string }[]
  image?: { src: string; alt: string }
  /** 写真1枚の代わりに置く要素（写真の組み合わせなど）。image より優先 */
  media?: ReactNode
  /** ボタンの下に並べる安心材料（短く・3つまで） */
  badges?: string[]
  /** 価格・納期などの要点。ヒーロー下の帯に並ぶ。ラベルは短く、値は1〜2行で */
  facts?: { label: string; value: string }[]
  /** 主ボタン。null で非表示（フォームが直下にあるページ用） */
  primary?: Cta | null
  /** LINEボタンのラベル。空文字で非表示 */
  lineLabel?: string
  /** 電話番号の横に出すテキストリンク（2つまで） */
  tertiary?: Cta | Cta[]
  /** 文字側を広めにとる（見出しを大きく見せたいトップページ用） */
  wideText?: boolean
  /** 背景のクラス。既定は bg-secondary */
  background?: string
  /** 計測用の場所名 */
  location: string
  /**
   * ヒーロー直下に出す、くわしい導入文（長くてよい）。
   * ヒーローは短く、詳しい説明はここに書く。最初の一文だけ太字になる。配列なら段落に分かれる。
   */
  intro?: string | string[]
  /** 大見出しの最小文字サイズ（rem）。1行が長い見出しを折り返さず収めたいときに下げる */
  titleMin?: number
}

/**
 * 下層ページ共通のヒーロー。
 * 並び順：主題 → 大見出し → 短い説明 → ボタン → 安心材料 → 電話 ／ 右に写真 ／ 下に要点の帯。
 * 最初の画面にボタンが入ることを優先して、説明は短く保つ。
 */
export function PageHero({
  kicker,
  title,
  lead,
  breadcrumbs,
  image,
  badges = DEFAULT_HERO_BADGES,
  facts,
  primary = { label: "無料で見積もり・相談する", href: ROUTES.contact },
  lineLabel = "LINEで写真を送って相談",
  tertiary,
  location,
  intro,
  media,
  wideText,
  background = "bg-secondary",
  titleMin,
}: PageHeroProps) {
  const visual: ReactNode = media ?? (image ? (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-xl shadow-primary/10 sm:aspect-[16/9] lg:aspect-[4/3]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 600px, 100vw"
        className="object-cover"
      />
    </div>
  ) : null)
  const links = tertiary ? (Array.isArray(tertiary) ? tertiary : [tertiary]) : []
  const center = !visual
  const PrimaryTag = primary?.href.startsWith("#") ? "a" : Link
  // 導入文は最初の一文を強調する
  const paragraphs = intro ? (Array.isArray(intro) ? intro : [intro]) : []
  const first = paragraphs[0] ?? ""
  const introCut = first.indexOf("。") + 1
  const introHead = introCut > 0 && introCut < first.length ? first.slice(0, introCut) : ""
  const introBody = first.slice(introHead.length)

  return (
    <>
      <section className={background} aria-labelledby="page-hero-heading">
        <div className="mx-auto max-w-content px-4 pb-10 pt-5 md:px-6 md:pb-14 md:pt-6">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <div
            className={`grid gap-x-14 gap-y-6 ${breadcrumbs ? "mt-5 md:mt-8" : "mt-3 md:mt-6"} ${
              visual
                ? `${wideText ? "lg:grid-cols-[1.2fr_1fr]" : "lg:grid-cols-2"} lg:grid-rows-[auto_1fr]`
                : "mx-auto max-w-3xl text-center"
            }`}
          >
            {/* 見出し */}
            <div className={visual ? "lg:col-start-1 lg:row-start-1" : ""}>
              <FitTitle id="page-hero-heading" text={title} kicker={kicker} center={center} min={titleMin} />
            </div>

            {/* 写真 */}
            {visual && <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">{visual}</div>}

            {/* 説明・ボタン */}
            <div className={visual ? "lg:col-start-1 lg:row-start-2" : ""}>
              <p className="jp text-base text-foreground [text-wrap:pretty] md:text-[17px]">{jp(lead)}</p>

              {(primary || lineLabel) && (
                <div className={`mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-7 ${center ? "sm:justify-center" : ""}`}>
                  {primary && (
                    <PrimaryTag
                      href={primary.href}
                      className={`inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-3 text-[16px] font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5 ${center ? "sm:px-8" : "sm:flex-auto"}`}
                    >
                      {primary.label}
                      <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
                    </PrimaryTag>
                  )}
                  {lineLabel && (
                    <LineButton
                      label={lineLabel}
                      location={`hero:${location}`}
                      className={`min-h-14 whitespace-nowrap px-6 text-[16px] ${center ? "sm:px-8" : "sm:flex-auto"}`}
                    />
                  )}
                </div>
              )}

              {badges.length > 0 && (
                <ul className={`flex flex-wrap gap-x-5 gap-y-1.5 ${primary || lineLabel ? "mt-4" : "mt-5"} ${center ? "justify-center" : ""}`}>
                  {badges.map((b) => (
                    <li key={b} className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                      <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              <div className={`mt-4 text-sm font-bold text-primary ${center ? "flex flex-col items-center" : ""}`}>
                <a
                  href={SITE_CONTACT.telHref}
                  className={`inline-flex flex-wrap items-center gap-x-1.5 underline-offset-4 hover:underline ${center ? "justify-center" : ""}`}
                >
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      お電話は <span className="text-lg font-black">{SITE_CONTACT.telDisplay}</span>
                    </span>
                  </span>
                  <span className="whitespace-nowrap font-medium">（{SITE_CONTACT.hours.tel}）</span>
                </a>
                {links.length > 0 && (
                  <ul className={`mt-2 flex flex-wrap gap-x-6 gap-y-1.5 ${center ? "justify-center" : ""}`}>
                    {links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-accent">
                          {l.label}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* 要点の帯 */}
          {facts && facts.length > 0 && (
            <dl className="mt-8 grid divide-y divide-border overflow-hidden rounded-2xl bg-card ring-1 ring-border md:mt-10 md:auto-cols-fr md:grid-flow-col md:divide-x md:divide-y-0">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-wrap items-baseline justify-between gap-x-4 px-5 py-3.5 md:block md:px-7 md:py-5">
                  <dt className="shrink-0 text-xs font-bold tracking-[0.08em] text-accent">{f.label}</dt>
                  <dd className="jp ml-auto text-right text-base font-black leading-snug text-primary md:ml-0 md:mt-1.5 md:text-left md:text-xl">
                    {/* 「小型 ○円〜／大型 ○円〜」は、折り返すなら「／」のところで */}
                    {f.value.split("／").map((v, i, all) => (
                      <span key={v} className="inline-block">
                        {jp(i < all.length - 1 ? `${v}／` : v)}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {paragraphs.length > 0 && (
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-[52rem] space-y-5 px-4 py-9 md:px-6 md:py-14">
            <p className="text-base leading-[2.1] text-foreground md:text-[17px]">
              {introHead && <strong className="font-bold text-primary">{introHead}</strong>}
              {introBody}
            </p>
            {paragraphs.slice(1).map((p) => (
              <p key={p} className="text-base leading-[2.1] text-foreground md:text-[17px]">
                {p}
              </p>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

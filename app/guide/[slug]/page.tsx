import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CheckCircle2, Clock, RefreshCw } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { jp, Jp } from "@/components/site/jp"
import { PageCta, PhotoCtaBand } from "@/components/site/page-cta"
import { FaqAccordion } from "@/components/site/faq-list"
import { JsonLd, articleLd, faqLd } from "@/components/seo/json-ld"
import { ArticleToc } from "@/components/guide/article-toc"
import { InlineCta } from "@/components/guide/inline-cta"
import { EcLinkBox } from "@/components/guide/ec-link-box"
import { AuthorBox } from "@/components/guide/author-box"
import { RelatedSection } from "@/components/guide/related-section"
import { CaseGallery, pickCases } from "@/components/guide/case-gallery"
import { formatDate } from "@/components/guide/guide-card"
import { LineButton } from "@/components/site/line-button"
import { contactHref } from "@/components/site/page-cta"
import { GUIDE_SLUGS, getGuide, getGuideCategory, getRelatedGuides } from "@/data/guides"
import { extractHeadings, readingMinutes, renderMarkdown } from "@/lib/markdown"
import { pageMetadata, SITE_NAME } from "@/lib/seo"
import { ROUTES, guideCategoryPath, guidePath } from "@/lib/routes"
import { signTypes } from "@/data/signTypes"
import { visual } from "@/lib/visual"

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const a = getGuide(slug)
  if (!a) return {}
  const meta = pageMetadata({
    title: a.metaTitle ?? `${a.title}｜${SITE_NAME}`,
    description: a.description,
    path: guidePath(a.slug),
    image: a.hero.src,
    imageAlt: a.hero.alt,
  })
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt ?? a.publishedAt,
    },
  }
}

export default async function GuideArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = getGuide(slug)
  if (!a) notFound()
  const cat = getGuideCategory(a.category)
  const headings = extractHeadings(a.body)
  const relatedArticles = getRelatedGuides(a, 3)
  const location = `guide-${a.slug}`
  const hasEcMarker = a.body.includes("[[ec]]")
  const hasCtaMarker = a.body.includes("[[cta]]")

  // 関連する看板の種類の事例写真（記事のヒーロー・「関連する看板の種類」のカード写真とは重ねない）
  const relatedTypeImgs = (a.related?.signTypes ?? []).map((s) => signTypes.find((t) => t.slug === s)?.img).filter((x): x is string => Boolean(x))
  const cases = pickCases({ signTypeSlugs: a.related?.signTypes, category: a.category, avoid: [a.hero.src, ...relatedTypeImgs] })
  // 「関連するサービス」の写真は、このページで使っている写真と重ねない
  const usedImages = [
    a.hero.src,
    ...cases.map((c) => c.src),
    visual("guide-inline-cta-photo").src,
    visual("guide-ec-materials").src,
    visual("guide-author-consult").src,
    visual("guide-author-factory").src,
    visual("guide-author-install").src,
  ]

  const body = renderMarkdown(a.body, {
    location,
    renderCta: () => <InlineCta location={location} st={a.cta?.st} />,
    renderEc: () => (a.ec ? <EcLinkBox links={a.ec} location={location} /> : null),
  })

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={[
          articleLd({
            title: a.title,
            description: a.description,
            path: guidePath(a.slug),
            image: a.hero.src,
            datePublished: a.publishedAt,
            dateModified: a.updatedAt,
          }),
          ...(a.faqs && a.faqs.length ? [faqLd(a.faqs.map((f) => ({ q: f.question, a: f.answer })))] : []),
        ]}
      />
      <main>
        {/* ヘッダー */}
        <section className="bg-secondary">
          <div className="mx-auto max-w-content px-4 pb-10 pt-6 md:px-6 md:pb-14 md:pt-8">
            <Breadcrumbs
              items={[
                { label: "看板の知識・ガイド", href: ROUTES.guide },
                ...(cat ? [{ label: cat.name, href: guideCategoryPath(cat.slug) }] : []),
                { label: a.title },
              ]}
            />
            <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                {cat && (
                  <Link href={guideCategoryPath(cat.slug)} className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    {cat.name}
                  </Link>
                )}
                <h1 className="jp mt-4 text-2xl font-black leading-[1.5] text-primary md:text-[2.125rem] md:leading-[1.5]">{jp(a.title)}</h1>
                <p className="mt-4 text-base text-foreground md:text-[17px]">{a.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    読了目安 約{readingMinutes(a.body)}分
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <time dateTime={a.updatedAt ?? a.publishedAt}>{a.updatedAt ? "更新日" : "公開日"} {formatDate(a.updatedAt ?? a.publishedAt)}</time>
                  </span>
                </div>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-muted shadow-xl shadow-primary/10 lg:col-span-5">
                <Image src={a.hero.src} alt={a.hero.alt} fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* 本文 + サイドバー */}
        <section className="bg-background">
          <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <article className="min-w-0 lg:col-span-8">
                {/* この記事でわかること */}
                <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-6">
                  <p className="text-xs font-bold tracking-widest text-accent">SUMMARY</p>
                  <p className="mt-1 text-base font-black text-primary">この記事でわかること</p>
                  <ul className="mt-3 space-y-2">
                    {a.summary.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm leading-relaxed text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 lg:hidden">
                  <ArticleToc headings={headings} />
                </div>

                <div className="mt-8 text-[15px] md:text-base">{body}</div>

                <CaseGallery items={cases} />

                {!hasCtaMarker && <InlineCta location={location} st={a.cta?.st} />}
                {a.ec && !hasEcMarker && <EcLinkBox links={a.ec} location={location} />}

                {a.faqs && a.faqs.length > 0 && (
                  <section aria-labelledby="article-faq" className="mt-12">
                    <p className="text-xs font-bold tracking-widest text-accent">FAQ</p>
                    <h2 id="article-faq" className="mt-1 text-xl font-black text-primary">
                      <Jp>よくある質問</Jp>
                    </h2>
                    <div className="mt-5">
                      <FaqAccordion items={a.faqs} />
                    </div>
                  </section>
                )}

                <AuthorBox />

                {a.related && <RelatedSection related={a.related} relatedArticles={relatedArticles} avoidImages={usedImages} />}
              </article>

              <aside className="hidden lg:col-span-4 lg:block">
                <div className="sticky top-24 space-y-5">
                  <ArticleToc headings={headings} />
                  <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
                    <p className="text-xs font-bold tracking-widest text-accent">CONSULT</p>
                    <p className="mt-2 text-base font-black leading-snug">写真を送るだけで、看板の提案と概算が届きます</p>
                    <p className="mt-2 text-xs leading-relaxed text-primary-foreground/90">相談・見積もり無料。製作のみOK、施工は全国対応。翌営業日までに返信します。</p>
                    <div className="mt-4 flex flex-col gap-2">
                      <LineButton label="LINEで写真を送る" location={`side:${location}`} className="w-full" />
                      <Link
                        href={contactHref({ st: a.cta?.st })}
                        className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-foreground"
                      >
                        フォームで無料見積もり
                      </Link>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-card p-5 ring-1 ring-border">
                    <p className="text-xs font-bold tracking-widest text-accent">SHORTCUT</p>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {[
                        { label: "看板の種類一覧（価格つき）", href: ROUTES.signTypes },
                        { label: "業種から看板を選ぶ", href: ROUTES.industries },
                        { label: "料金の目安・シミュレーター", href: ROUTES.price },
                        { label: "30秒 看板診断", href: ROUTES.diagnosis },
                        { label: "全国の施工対応エリア", href: ROUTES.installation },
                      ].map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="font-bold text-primary underline-offset-4 hover:underline">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <PhotoCtaBand
          title={a.cta?.title ?? "記事を読んで「うちの店には何が合う？」と思ったら、写真を送ってください"}
          subtitle={a.cta?.subtitle ?? "店舗の正面写真と業種・ご予算がわかれば、おすすめの看板と概算を翌営業日までにお返しします。相談・見積もりは無料です。"}
          location={location}
          st={a.cta?.st}
        />
        <PageCta
          title="看板の製作・施工・撤去まで、全国どこでもご相談ください。"
          subtitle="製作のみのご依頼も大歓迎。施工・点検・撤去は全国47都道府県に対応しています。"
          location={location}
          st={a.cta?.st}
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

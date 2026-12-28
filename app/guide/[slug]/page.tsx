import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { notFound } from "next/navigation"
import { CheckCircle2, Clock, RefreshCw } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { jp, Jp } from "@/components/site/jp"
import { PageCta, contactHref } from "@/components/site/page-cta"
import { FaqAccordion } from "@/components/site/faq-list"
import { JsonLd, articleLd, faqLd } from "@/components/seo/json-ld"
import { ArticleToc } from "@/components/guide/article-toc"
import { ArticleFigure } from "@/components/guide/article-figure"
import { InlineCta } from "@/components/guide/inline-cta"
import { EcLinkBox } from "@/components/guide/ec-link-box"
import { AuthorBox } from "@/components/guide/author-box"
import { RelatedSection } from "@/components/guide/related-section"
import { CaseGallery, pickCases } from "@/components/guide/case-gallery"
import { formatDate } from "@/components/guide/guide-card"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { GUIDE_SLUGS, getGuide, getGuideCategory, getRelatedGuides } from "@/data/guides"
import { extractHeadings, readingMinutes, renderMarkdown } from "@/lib/markdown"
import { pageMetadata, SITE_NAME } from "@/lib/seo"
import { ROUTES, guideCategoryPath, guidePath } from "@/lib/routes"
import { signTypes } from "@/data/signTypes"
import { visual } from "@/lib/visual"
import { DRESS_SET } from "@/data/sign-explain"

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
  const [titleMain, titleSub] = a.title.split("｜")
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
    renderFigure: (f) => <ArticleFigure {...f} location={location} />,
    renderEc: () => (a.ec ? <EcLinkBox links={a.ec} location={location} st={a.cta?.st} /> : null),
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
                { label: titleMain },
              ]}
            />
            <div className="mt-5 grid gap-5 md:mt-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-4">
              <div className="lg:col-span-7">
                {cat && (
                  <Link href={guideCategoryPath(cat.slug)} className="mb-4 hidden rounded-full bg-accent px-3.5 py-1.5 text-sm font-bold text-accent-foreground md:inline-flex">
                    {cat.name}
                  </Link>
                )}
                {/* 題名は「｜」の前を大きく、後ろを一段小さく。ひと目で何の記事かわかるように */}
                <h1 className="jp font-black text-primary">
                  <span className="block text-[1.625rem] leading-[1.45] md:text-[2.5rem] md:leading-[1.4]">{jp(titleMain)}</span>
                  {titleSub && (
                    <>
                      <span className="sr-only">｜</span>
                      <span className="mt-2 block text-[1.0625rem] font-bold leading-[1.65] md:mt-3 md:text-[1.375rem] md:leading-[1.6]">{jp(titleSub)}</span>
                    </>
                  )}
                </h1>
              </div>
              {/* スマホでは題名のすぐ下に写真を出す。PCでは右側 */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-muted shadow-xl shadow-primary/10 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
                <Image src={a.hero.src} alt={a.hero.alt} fill preload fetchPriority="high" sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
              </div>
              <div className="lg:col-span-7">
                <p className="text-base text-foreground md:text-[17px]">{a.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    約{readingMinutes(a.body)}分で読めます
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    <time dateTime={a.updatedAt ?? a.publishedAt}>{a.updatedAt ? "更新日" : "公開日"} {formatDate(a.updatedAt ?? a.publishedAt)}</time>
                  </span>
                </div>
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
                <div className="rounded-2xl bg-secondary p-5 md:p-7">
                  <p className="text-xl font-black text-primary">この記事でわかること</p>
                  <ul className="mt-4 space-y-3">
                    {a.summary.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-base font-bold leading-[1.7] text-primary">
                        <CheckCircle2 className="mt-[0.2em] h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                        <Jp>{s}</Jp>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 lg:hidden">
                  <ArticleToc headings={headings} />
                </div>

                <div className="mt-10">{body}</div>

                <CaseGallery items={cases} />

                {/* 本文の途中に案内が無い記事は、ここで1つだけ出す（続けて2つ出さない） */}
                {a.ec && !hasEcMarker ? (
                  <EcLinkBox links={a.ec} location={location} st={a.cta?.st} />
                ) : (
                  !hasCtaMarker && <InlineCta location={location} st={a.cta?.st} />
                )}

                {a.faqs && a.faqs.length > 0 && (
                  <section aria-labelledby="article-faq" className="mt-16">
                    <h2 id="article-faq" className="text-[1.375rem] font-black text-primary md:text-[1.625rem]">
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
                <ArticleToc headings={headings} />
                {/* 目次は流れて、相談の欄だけがついてくる（ボタンが画面に収まったまま読める） */}
                <div className="sticky top-24 mt-5 space-y-5">
                  <div className="overflow-hidden rounded-2xl bg-primary text-primary-foreground">
                    <div className="relative aspect-[16/9] bg-muted">
                      <Image src={DRESS_SET.day.src} alt={DRESS_SET.day.alt} fill sizes="380px" className="object-cover" />
                    </div>
                    <div className="p-5 xl:p-6">
                      <p className="text-xl font-black leading-[1.5]">
                        <Jp>写真を送るだけで、合う看板と金額がわかります</Jp>
                      </p>
                      <p className="mt-2 text-base leading-[1.75] text-primary-foreground/95">相談も見積もりも無料。翌営業日までにお返事します。</p>
                      <div className="mt-4 flex flex-col gap-2.5">
                        <LineButton label="LINEで写真を送る" location={`side:${location}`} className="min-h-[3.25rem] w-full" />
                        <CtaLink
                          href={contactHref({ st: a.cta?.st })}
                          location={`side:${location}`}
                          className="inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full bg-accent px-5 text-base font-bold text-accent-foreground"
                        >
                          フォームで無料見積もり
                        </CtaLink>
                      </div>
                    </div>
                  </div>
                  <nav aria-label="看板を選ぶ" className="rounded-2xl bg-card p-5 ring-1 ring-border xl:p-6">
                    <p className="text-lg font-black text-primary">看板を選ぶ</p>
                    <ul className="mt-1 divide-y divide-border">
                      {[
                        { label: "看板の種類と価格", href: ROUTES.signTypes },
                        { label: "業種から選ぶ", href: ROUTES.industries },
                        { label: "料金の目安", href: ROUTES.price },
                        { label: "30秒の看板診断", href: ROUTES.diagnosis },
                        { label: "全国どこでも取り付け", href: ROUTES.installation },
                      ].map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="flex min-h-12 items-center text-base font-bold text-primary underline-offset-4 hover:underline">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <PageCta
          title={a.cta?.title ?? "うちの店には何が合う？ と思ったら、写真を送ってください"}
          subtitle={a.cta?.subtitle ?? "お店の正面の写真と業種・ご予算がわかれば、おすすめの看板と金額の目安を翌営業日までにお返しします。相談も見積もりも無料です。"}
          location={location}
          st={a.cta?.st}
        />
      </main>
      <SiteFooter />
    </div>
  )
}

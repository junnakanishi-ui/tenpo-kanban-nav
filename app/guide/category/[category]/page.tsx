import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { GuideCard } from "@/components/guide/guide-card"
import { GUIDE_CATEGORIES, GUIDE_CATEGORY_SLUGS, getGuideCategory, getGuidesByCategory, type GuideCategorySlug } from "@/data/guides"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guideCategoryPath } from "@/lib/routes"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDE_CATEGORY_SLUGS.map((category) => ({ category }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const cat = getGuideCategory(category)
  if (!cat) return {}
  const img = visual(`guide-cat-${cat.slug}` as VisualSlotId)
  return pageMetadata({ title: cat.meta.title, description: cat.meta.description, path: guideCategoryPath(cat.slug), image: img.src, imageAlt: img.alt })
}

export default async function GuideCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const cat = getGuideCategory(category)
  if (!cat) notFound()
  const articles = getGuidesByCategory(cat.slug as GuideCategorySlug)
  const heroImage = visual(`guide-cat-${cat.slug}` as VisualSlotId)

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow={cat.nameEn}
          title={cat.name}
          lead={cat.desc}
          breadcrumbs={[{ label: "看板の知識・ガイド", href: ROUTES.guide }, { label: cat.name }]}
          image={heroImage}
          badges={["相談・見積もり無料", "製作のみOK", "全国施工・撤去対応"]}
          primary={{ label: "写真を送って相談する", href: ROUTES.contact }}
          tertiary={{ label: "看板の種類と価格を見る", href: ROUTES.signTypes }}
          location={`guide-cat-${cat.slug}`}
        />

        <section aria-label="カテゴリ" className="bg-background">
          <div className="mx-auto max-w-content px-4 pt-10 md:px-6 md:pt-14">
            <ul className="flex flex-wrap gap-2">
              {GUIDE_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={guideCategoryPath(c.slug)}
                    aria-current={c.slug === cat.slug ? "page" : undefined}
                    className={`inline-flex rounded-full px-4 py-2 text-sm font-bold ring-1 transition-colors ${
                      c.slug === cat.slug ? "bg-primary text-primary-foreground ring-primary" : "bg-card text-primary ring-border hover:bg-secondary"
                    }`}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="list-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-16">
            <h2 id="list-heading" className="text-xl font-black text-primary md:text-2xl">
              <Jp>{cat.name}の記事（{articles.length}件）</Jp>
            </h2>
            {articles.length === 0 ? (
              <p className="mt-6 rounded-2xl bg-card p-6 text-sm text-muted-foreground ring-1 ring-border">記事を準備中です。</p>
            ) : (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((a) => (
                  <li key={a.slug}>
                    <GuideCard article={a} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <PageCta
          title="読んで迷ったら、写真を送ってください。"
          subtitle="店舗の写真と業種・ご予算がわかれば、おすすめの看板と概算を翌営業日までにお返しします。相談・見積もりは無料です。"
          location={`guide-cat-${cat.slug}`}
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

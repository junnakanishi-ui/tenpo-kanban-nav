import type { Metadata } from "next"
import Link from "@/components/site/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { GuideCard } from "@/components/guide/guide-card"
import { GUIDE_CATEGORIES, GUIDE_CATEGORY_SLUGS, getGuideCategory, getGuidesByCategory, type GuideCategorySlug } from "@/data/guides"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guideCategoryPath } from "@/lib/routes"
import { visual, type VisualSlotId } from "@/lib/visual"
import { SectionHeading } from "@/components/site/section-heading"
import { EcBand } from "@/components/site/ec-band"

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
          title={cat.name}
          lead={cat.desc}
          breadcrumbs={[{ label: "看板の知識・ガイド", href: ROUTES.guide }, { label: cat.name }]}
          image={heroImage}
          badges={["相談・見積もり無料", "製作のみOK", "全国施工・撤去対応"]}
          primary={{ label: "写真を送って相談する", href: ROUTES.contact }}
          tertiary={{ label: "看板の種類と価格を見る", href: ROUTES.signTypes }}
          location={`guide-cat-${cat.slug}`}
        />

        <section aria-labelledby="list-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-20">
            <SectionHeading id="list-heading" title={`${cat.name}の記事`} />
            <nav aria-label="ほかのテーマ" className="mt-6">
              <ul className="flex flex-wrap gap-2.5">
                {GUIDE_CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={guideCategoryPath(c.slug)}
                      aria-current={c.slug === cat.slug ? "page" : undefined}
                      className={`inline-flex min-h-11 items-center rounded-full px-5 text-base font-bold transition-colors ${
                        c.slug === cat.slug ? "bg-primary text-primary-foreground" : "bg-secondary text-primary hover:bg-primary hover:text-primary-foreground"
                      }`}
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="mt-9 grid gap-x-6 gap-y-7 sm:grid-cols-2 md:mt-12 md:gap-y-11 lg:grid-cols-3">
              {articles.map((a) => (
                <li key={a.slug}>
                  <GuideCard article={a} compact />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EcBand location={`guide-cat-${cat.slug}`} />

        <PageCta
          title="読んで迷ったら、写真を送ってください。"
          subtitle="店舗の写真と業種・ご予算がわかれば、おすすめの看板と概算を翌営業日までにお返しします。相談・見積もりは無料です。"
          location={`guide-cat-${cat.slug}`}
        />
      </main>
      <SiteFooter />
    </div>
  )
}

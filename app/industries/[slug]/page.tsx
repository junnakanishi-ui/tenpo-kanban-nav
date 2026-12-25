import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { INDUSTRY_LP_SLUGS, INDUSTRY_LPS, getIndustryLp } from "@/data/industries-lp"
import { signTypes } from "@/data/signTypes"
import { pageMetadata } from "@/lib/seo"
import { visualOr } from "@/lib/visual"
import type { IndustryLP } from "@/data/industries-lp"
import { Jp } from "@/components/site/jp"
import { cardGrid } from "@/lib/card-grid"

/** 生成画像（public/images/visual/industry-<slug>.jpg）があればヒーロー画像を差し替える */
function withVisualHero(lp: IndustryLP): IndustryLP {
  return { ...lp, hero: { ...lp.hero, image: visualOr(`industry-${lp.slug}`, lp.hero.image) } }
}
import { ROUTES, industryPath, signTypePath } from "@/lib/routes"

export const dynamicParams = false

export function generateStaticParams() {
  return INDUSTRY_LP_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const found = getIndustryLp(slug)
  if (!found) return {}
  const lp = withVisualHero(found)
  return pageMetadata({
    title: lp.meta.title,
    description: lp.meta.description,
    path: industryPath(slug),
    image: lp.hero.image.src,
    imageAlt: lp.hero.image.alt,
  })
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const found = getIndustryLp(slug)
  if (!found) notFound()
  const lp = withVisualHero(found)
  const typeBySlug = Object.fromEntries(signTypes.map((s) => [s.slug, s]))
  const related = lp.related
    .map((r) => INDUSTRY_LPS.find((i) => i.slug === r))
    .filter((r): r is IndustryLP => Boolean(r))
    .map(withVisualHero)

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: `${lp.name}の看板デザイン・製作・施工`,
          description: lp.meta.description,
          path: industryPath(lp.slug),
          image: lp.hero.image.src,
        })}
      />
      <main>
        <PageHero
          eyebrow={lp.nameEn}
          kicker={`${lp.name}の看板`}
          title={lp.hero.title}
          lead={lp.hero.summary}
          intro={lp.hero.lead}
          breadcrumbs={[{ label: "業種から選ぶ", href: ROUTES.industries }, { label: lp.name }]}
          image={lp.hero.image}
          facts={lp.hero.facts}
          primary={{ label: "写真を送って提案をもらう", href: contactHref({ st: `${lp.name}の看板` }) }}
          location={`industry-${lp.slug}`}
        />

        {/* 課題 */}
        <section aria-labelledby="pains-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="pains-heading" eyebrow="COMMON ISSUES" title={`${lp.name}の看板で、よくあるお悩み`} />
            <div className="mt-10 grid gap-5 md:grid-cols-3 md:mt-12">
              {lp.pains.map((p, i) => (
                <div key={p.title} className="rounded-2xl bg-card p-6 ring-1 ring-border">
                  <p className="text-xs font-black tracking-widest text-accent">お悩み {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-black text-primary"><Jp>{p.title}</Jp></h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* おすすめセット */}
        <section id="recommended" aria-labelledby="rec-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="rec-heading" eyebrow="RECOMMENDED" title={`${lp.name}におすすめの看板セット`} lead="役割の違う看板を組み合わせるのが基本。まとめてご依頼いただくとデザインのトーンが揃い、施工費も1回分で済みます。" />
            <ol className={`${cardGrid(lp.recommended.length)} mt-10 md:mt-12`}>
              {lp.recommended.map((r, i) => {
                const t = typeBySlug[r.slug]
                if (!t) return null
                return (
                  <li key={r.slug} className="flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border">
                    <div className="relative aspect-[4/3] bg-muted">
                      <Image src={t.img} alt={t.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                      <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-black text-accent-foreground shadow-md">{i + 1}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-bold text-accent">{r.role}</p>
                      <p className="mt-1 text-lg font-black text-primary">{t.name}</p>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{r.reason}</p>
                      <p className="mt-3 text-sm font-black text-primary">{r.price}</p>
                      <Link href={signTypePath(r.slug)} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary underline-offset-4 hover:underline">
                        価格と事例を見る <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* 事例ギャラリー */}
        <section id="gallery" aria-labelledby="gallery-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="gallery-heading" eyebrow="IDEA GALLERY" title={`${lp.name}の看板、こんなふうに`} lead="「この雰囲気で」とお伝えいただければ、同じテイストでご提案します。" />
            <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 md:mt-12">
              {lp.gallery.map((g, i) => (
                <li key={g.src} className={`group relative overflow-hidden rounded-2xl bg-muted ${i === 0 ? "col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto" : "aspect-[4/3]"}`}>
                  <Image src={g.src} alt={g.alt} fill sizes={i === 0 ? "(min-width: 768px) 800px, 100vw" : "(min-width: 768px) 400px, 50vw"} className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent p-3 pt-10 md:p-4">
                    {g.tag && <span className="mb-1 inline-block rounded-full bg-accent px-2 py-0.5 text-[12px] font-bold text-accent-foreground">{g.tag}</span>}
                    <p className="text-xs font-bold leading-snug text-primary-foreground md:text-sm">{g.caption}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PhotoCtaBand
          title={`${lp.name}の看板、写真を送るだけで“効く組み合わせ”をご提案します`}
          subtitle="店舗の正面写真と予算感をお送りください。翌営業日までに、おすすめの看板と概算をお返しします。"
          location={`industry-${lp.slug}`}
          st={`${lp.name}の看板`}
        />

        {/* 予算別プラン */}
        <section id="plans" aria-labelledby="plans-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="plans-heading" eyebrow="PLANS" title="予算別・おすすめプラン" lead="税込の目安です。写真をお送りいただければ、建物に合わせて正確な金額をご案内します。" />
            <div className="mt-10 grid gap-5 md:grid-cols-3 md:mt-12">
              {lp.plans.map((p) => (
                <div key={p.id} className="flex flex-col rounded-2xl bg-card p-6 ring-1 ring-border">
                  <p className="text-xs font-bold tracking-widest text-accent">{p.budget}</p>
                  <h3 className="mt-2 text-xl font-black text-primary"><Jp>{p.title}</Jp></h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <ul className="mt-4 flex-1 space-y-1.5">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-primary">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-xl bg-secondary p-4">
                    <p className="text-xs font-bold text-muted-foreground">合計目安（税込）</p>
                    <p className="text-2xl font-black text-primary">{p.total}</p>
                  </div>
                  <Link href={contactHref({ st: `${lp.name}／${p.title}` })} className="mt-4 inline-flex items-center justify-center gap-1 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5">
                    このプランで相談する <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 文言 */}
        <section id="copy" aria-labelledby="copy-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="copy-heading" eyebrow="COPY IDEAS" title={`${lp.name}の看板に載せる文言アイデア`} lead="そのまま使っても、お店らしい一言に変えても。文言からのご提案も承ります。" />
            <div className="mt-10 grid gap-5 md:grid-cols-3 md:mt-12">
              {lp.copy.map((c) => (
                <div key={c.title} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                  <p className="border-l-4 border-accent pl-3 font-bold leading-snug text-primary">{c.title}</p>
                  <ul className="mt-3 space-y-2">
                    {c.lines.map((l) => (
                      <li key={l} className="rounded-xl bg-secondary px-3 py-2 text-sm font-bold text-primary">「{l}」</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ポイント */}
        <section aria-labelledby="tips-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="tips-heading" eyebrow="TIPS" title={`${lp.name}の看板で失敗しない4つのポイント`} />
            <ol className={`${cardGrid(lp.tips.length)} mt-10 md:mt-12`}>
              {lp.tips.map((t, i) => (
                <li key={t.title} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                  <p className="text-2xl font-black text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2 font-bold text-primary">{t.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <FaqSection items={lp.faqs} lead={`${lp.name}の看板についてよく寄せられる質問にお答えします`} />

        <LpRelatedGuides industry={lp.slug} title={`${lp.name}のオーナー様に読んでほしい記事`} className="bg-muted/50" />

        {/* 関連業種 */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="bg-background">
            <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
              <SectionHeading id="related-heading" eyebrow="OTHER INDUSTRIES" title="ほかの業種も見る" />
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={industryPath(r.slug)} className="group flex items-center gap-4 rounded-2xl bg-card p-3 ring-1 ring-border transition-shadow hover:shadow-lg">
                      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-muted">
                        <Image src={r.hero.image.src} alt={r.hero.image.alt} fill sizes="112px" className="object-cover" />
                      </div>
                      <div>
                        <p className="font-black text-primary">{r.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{r.hero.title.replace(/\n/g, "")}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 text-center">
                <Link href={ROUTES.industries} className="text-sm font-bold text-primary underline-offset-4 hover:underline">業種一覧へ →</Link>
              </div>
            </div>
          </section>
        )}

        <PageCta
          title={`${lp.name}の看板、まずは写真を1枚。`}
          subtitle="店舗の正面写真と、予算感・オープン時期をお送りください。業種に合わせた看板の組み合わせと概算を、翌営業日までにご提案します。製作のみ・施工込み、どちらも歓迎です。"
          location={`industry-${lp.slug}`}
          st={`${lp.name}の看板`}
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

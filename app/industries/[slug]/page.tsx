import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection } from "@/components/site/faq-list"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { EcSection, PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Band, MoreLink, RuledColumns } from "@/components/service/blocks"
import { PlanRows } from "@/components/industry/plan-rows"
import { SignWords } from "@/components/industry/sign-words"
import { industryEcItems } from "@/data/industry-extras"
import { withCommonFaqs } from "@/data/common-faqs"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { INDUSTRY_LP_SLUGS, INDUSTRY_LPS, getIndustryLp } from "@/data/industries-lp"
import { signTypes } from "@/data/signTypes"
import { pageMetadata } from "@/lib/seo"
import { visualOr } from "@/lib/visual"
import type { IndustryLP } from "@/data/industries-lp"
import { Jp } from "@/components/site/jp"
import { MOSAIC, mosaicItem } from "@/lib/card-grid"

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

  // おすすめの看板には、同じ業種の写真があればそれを使う（下の写真一覧からは外して、同じ写真が2回出ないようにする）
  const used = new Set<string>()
  const picks = lp.recommended.flatMap((r) => {
    const t = typeBySlug[r.slug]
    if (!t) return []
    const shot = r.image ?? lp.gallery.find((g) => g.tag && t.name.includes(g.tag) && !used.has(g.src)) ?? { src: t.img, alt: t.alt }
    used.add(shot.src)
    return [{ r, t, image: { src: shot.src, alt: shot.alt } }]
  })
  const shots = lp.gallery.filter((g) => !used.has(g.src))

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

        {/* おすすめの組み合わせ */}
        <Band id="recommended" labelledBy="rec-heading">
          <SectionHeading id="rec-heading" title={`${lp.name}なら、この看板から`} lead="役目のちがう看板を組み合わせるのが基本です。まず1つだけでも大丈夫。まとめて頼むと、取り付けの費用が1回分で済みます。" />
          <PhotoColumns
            cols={2}
            className="mt-8 md:mt-10"
            items={picks.map(({ r, t, image }) => ({
              id: r.slug,
              title: r.role,
              sub: `${t.name} ${r.price}`,
              text: r.reason,
              image,
              href: signTypePath(r.slug),
              linkLabel: `${t.name}の価格と写真を見る`,
            }))}
          />
        </Band>

        {/* 悩み */}
        <Band labelledBy="pains-heading" tone="tint">
          <SplitSection id="pains-heading" title={`${lp.name}の看板で、よくあるお悩み`} lead="当てはまるものがあれば、写真と一緒に教えてください。">
            <ul className="divide-y divide-border border-y border-border">
              {lp.pains.map((p) => (
                <li key={p.title} className="py-6">
                  <h3 className="text-xl font-black leading-snug text-primary md:text-[1.375rem]">
                    <Jp>{`「${p.title}」`}</Jp>
                  </h3>
                  <p className="mt-2 text-base leading-[1.85] text-foreground">{p.desc}</p>
                </li>
              ))}
            </ul>
          </SplitSection>
        </Band>

        {/* 写真 */}
        <Band id="gallery" labelledBy="gallery-heading">
          <SectionHeading id="gallery-heading" title={`${lp.name}の看板、こんなふうに`} lead="「この感じで」と教えていただければ、同じ雰囲気でご提案します。" />
          <ul className={`${MOSAIC} mt-8 !gap-y-7 md:mt-10 md:!gap-y-10`}>
            {shots.map((g, i) => (
              <li key={g.src} className={`group ${mosaicItem(i, shots.length)}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1280px) 590px, 48vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-foreground md:text-base">
                  {g.tag && <span className="block font-bold text-primary">{g.tag}</span>}
                  {g.caption}
                </p>
              </li>
            ))}
          </ul>
        </Band>

        <PhotoCtaBand
          title={`${lp.name}の看板、写真を送るだけで“効く組み合わせ”をご提案します`}
          subtitle="店舗の正面写真と予算感をお送りください。翌営業日までに、おすすめの看板と概算をお返しします。"
          location={`industry-${lp.slug}`}
          st={`${lp.name}の看板`}
        />

        {/* 予算別 */}
        <Band id="plans" labelledBy="plans-heading" tone="tint">
          <SectionHeading id="plans-heading" title="その予算で、ここまでできます" lead="税込の目安です。写真を送っていただければ、建物に合わせた金額をお出しします。" />
          <PlanRows plans={lp.plans} industry={lp.name} location={`industry-${lp.slug}`} className="mt-8 md:mt-10" />
        </Band>

        {/* 載せる言葉 */}
        <Band id="copy" labelledBy="copy-heading">
          <SectionHeading id="copy-heading" title="看板に載せる言葉、そのまま使えます" lead={`${lp.name}でよく使われる言い方を集めました。お店らしい一言に変えるお手伝いもします。`} />
          <SignWords groups={lp.copy} className="mt-8 md:mt-10" />
        </Band>

        {/* コツ */}
        <Band labelledBy="tips-heading" tone="tint">
          <SectionHeading id="tips-heading" title={`${lp.name}の看板で失敗しない、4つのコツ`} />
          <RuledColumns className="mt-8 md:mt-10" groups={lp.tips.map((t) => ({ title: t.title, text: t.desc }))} />
        </Band>

        <FaqSection items={withCommonFaqs(lp.faqs)} title={`${lp.name}の看板、よくあるご質問`} location={`industry-${lp.slug}-faq`} />

        <EcSection
          title="できあいの看板なら、通販が早くて安い！"
          lead="同じ会社が運営する看板通販「サインシティ」なら、できあいの看板を1点から買えます。ネット最安に挑戦中です！"
          items={industryEcItems(lp.slug)}
          st={`${lp.name}の看板`}
          slug={`industry-${lp.slug}`}
        />

        <LpRelatedGuides industry={lp.slug} title={`${lp.name}の方に、よく読まれています`} />

        {/* 関連業種 */}
        {related.length > 0 && (
          <Band labelledBy="related-heading" tone="tint">
            <SectionHeading id="related-heading" title="近い業種の看板も、参考になります" action={<MoreLink href={ROUTES.industries}>業種をすべて見る</MoreLink>} />
            <PhotoColumns
              className="mt-8 md:mt-10"
              items={related.map((r) => ({ id: r.slug, title: r.name, text: r.hero.title.replace(/\n/g, ""), image: r.hero.image, href: industryPath(r.slug), linkLabel: `${r.name}の看板を見る` }))}
            />
          </Band>
        )}

        <PageCta
          title={`${lp.name}の看板、まずは写真を1枚。`}
          subtitle="店舗の正面写真と、予算感・オープン時期をお送りください。業種に合わせた看板の組み合わせと概算を、翌営業日までにご提案します。製作のみ・施工込み、どちらも歓迎です。"
          location={`industry-${lp.slug}`}
          st={`${lp.name}の看板`}
        />
      </main>
      <SiteFooter />
    </div>
  )
}

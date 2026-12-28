import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { PriceRows } from "@/components/price/price-rows"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { AREAS, AREA_SLUGS, REGION_NOTES, getArea } from "@/data/areas"
import { INSTALLATION_FEES } from "@/data/installation-fees"
import { PRICE_ROWS, getPriceRow } from "@/data/price-guide"
import { signTypes } from "@/data/signTypes"
import { industries } from "@/data/industries"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, areaPath, industryPath, signTypePath } from "@/lib/routes"
import { REGION_VISUAL_SLOTS } from "@/data/area-region-visuals"
import { visual, type VisualSlotId } from "@/lib/visual"
import { Jp, jp } from "@/components/site/jp"
import { withCommonFaqs } from "@/data/common-faqs"

export const dynamicParams = false

export function generateStaticParams() {
  return AREA_SLUGS.map((slug) => ({ slug }))
}

const HERO = visual("hero-area")
const HERO_IMG = HERO.src

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const a = getArea(slug)
  if (!a) return {}
  return pageMetadata({
    title: `${a.name}の看板製作・施工・撤去｜${a.cities.slice(0, 3).join("・")}ほか全域対応・施工費33,000円〜｜店舗看板ナビ`,
    description: `${a.name}（${a.cities.join("・")}など）の店舗看板の製作・取り付け施工・点検・撤去に対応。プレート看板・突き出し看板・チャンネル文字・スタンド看板・のぼりまで、製作のみも施工込みも。施工費33,000円〜、写真を送るだけで翌営業日までに概算。${a.base}が窓口となり、地域の協力職人が伺います。`,
    path: areaPath(a.slug),
    image: HERO_IMG,
    imageAlt: `${a.name}での看板施工`,
  })
}

const SERVICES: { slot: VisualSlotId; title: string; desc: string; href: string }[] = [
  { slot: "area-service-production-only", title: "製作のみ（全国発送）", desc: "取付金具・原寸テンプレート・説明書を同梱して発送。ご自身や地元の工務店での取り付けに。", href: ROUTES.productionOnly },
  { slot: "area-service-installation", title: "製作＋施工", desc: "地域の協力職人が取り付けに伺います。高所作業車・申請代行・電気工事まで一式で。", href: ROUTES.installation },
  { slot: "area-service-inspection", title: "看板の点検", desc: "落下事故と条例違反を防ぐ安全点検。写真付き報告書と自治体提出書類の作成。", href: ROUTES.inspection },
  { slot: "area-service-removal", title: "看板の撤去・修理", desc: "閉店・移転の撤去と原状回復、LED交換や面板の張り替え。他社製の看板もOK。", href: ROUTES.removal },
]

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = getArea(slug)
  if (!a) notFound()
  const region = REGION_NOTES[a.region]
  const regionPhoto = visual(REGION_VISUAL_SLOTS[a.region])
  const neighbors = AREAS.filter((x) => x.region === a.region && x.slug !== a.slug)
  const popular = PRICE_ROWS.filter((r) => ["plate-sign", "projecting-sign", "stand-sign", "channel-letter", "window-sign", "freestanding-sign"].includes(r.slug))

  const faqs: FaqItem[] = [
    { id: "area", question: `${a.name}のどの地域でも来てもらえますか？`, answer: `はい。${a.cities.join("・")}をはじめ${a.name}全域に対応しています。${a.base}が窓口となり、地域の協力職人が現地へ伺います。離島・山間部は交通費・運搬費が別途かかる場合がありますので、住所と写真をお送りください。` },
    { id: "fee", question: `${a.name}での施工費はいくらですか？`, answer: "全国共通で職人1名33,000円〜、諸経費5,500円〜が基本です。2階以上は高所作業車（33,000〜66,000円）、自立看板は基礎工事費が加わります。写真をお送りいただければ、製作費と合わせて事前に確定します。" },
    { id: "survey", question: "現地調査には来てもらえますか？", answer: "スマホの写真と幅・高さの目安があれば、ほとんどのケースで現地調査なしに概算から施工まで進められます。大型看板や高所施工で下地の確認が必要な場合は現地調査に伺います（基本無料。足場や特殊な調査が必要な場合は16,500円〜）。" },
    { id: "only", question: "製作だけ頼んで、取り付けは地元の業者に頼めますか？", answer: "もちろんです。製作のみのご依頼を歓迎しています。取付金具・原寸テンプレート・施工説明書を同梱して発送しますので、地元の工務店や内装業者さんにそのままお渡しいただけます。" },
    { id: "permit", question: `${a.name}の屋外広告物条例や申請も対応してもらえますか？`, answer: "はい。屋外広告物の許可申請、高所作業車を路上に停める場合の道路使用許可申請など、必要な申請の要否判断と書類作成・提出を代行します（33,000円〜）。景観条例の指定区域では看板の色や面積に制限があるため、製作前に確認します。" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={[
          serviceLd({
            name: `${a.name}の看板製作・施工・点検・撤去`,
            description: `${a.name}全域で店舗看板の製作・施工・点検・撤去に対応。`,
            path: areaPath(a.slug),
            image: HERO_IMG,
          }),
        ]}
      />
      <main>
        <PageHero
          title={`${a.name}の看板製作・施工。\n製作のみも施工込みも対応。`}
          lead={`${a.name}全域で、店舗看板のデザイン・製作・取り付け・点検・撤去に対応します。写真を送るだけで、翌営業日までに概算をご案内します。`}
          intro={`${a.cities.join("・")}をはじめ${a.name}全域で、店舗看板のデザイン・製作・取り付け施工・点検・撤去に対応しています。窓口は${a.base}、現地には地域の協力職人が伺います。写真を送るだけで、製作費と施工費の概算を翌営業日までにご案内します。`}
          breadcrumbs={[{ label: "対応エリア", href: ROUTES.area }, { label: a.name }]}
          image={{ src: HERO_IMG, alt: `${a.name}での看板施工の様子` }}
          facts={[
            { label: "施工費（税込）", value: "33,000円〜" },
            { label: "窓口", value: a.base },
            { label: "対応内容", value: "製作・施工・点検・撤去" },
          ]}
          primary={{ label: "写真を送って見積もりを依頼", href: contactHref({ st: `${a.name}の看板` }) }}
          location={`area-${a.slug}`}
        />

        {/* 地域の特徴 */}
        <section aria-labelledby="local-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-14">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted md:rounded-3xl lg:col-span-6">
                <Image src={regionPhoto.src} alt={regionPhoto.alt} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 94vw" className="object-cover" />
              </div>
              <div className="lg:col-span-6">
                <h2 id="local-heading" className="text-[1.625rem] font-black leading-[1.4] text-primary md:text-[2rem]">
                  <Jp>{`${a.name}での看板づくり`}</Jp>
                </h2>
                <p className="mt-4 text-base leading-[1.9] text-foreground md:text-[17px]">{a.note}</p>
                <div className="mt-6 border-l-4 border-accent pl-5">
                  <h3 className="text-lg font-black leading-snug text-primary md:text-xl">
                    <Jp>{`${a.region}の気候に合わせた注意点`}</Jp>
                  </h3>
                  <p className="mt-2 text-base font-bold leading-[1.75] text-primary">{region.climate}</p>
                  <p className="mt-1 text-base leading-[1.85] text-foreground">{region.advice}</p>
                </div>
                <p className="mt-6 text-base leading-[1.85] text-foreground">
                  <span className="font-bold text-primary">伺える地域　</span>
                  {a.cities.join("、")} ほか{a.name}全域
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* サービス */}
        <section aria-labelledby="service-heading" className="bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="service-heading" title={`${a.name}でお手伝いできること`} lead="新しい看板づくりから、今ある看板の点検・修理・撤去まで。相談する先は1つで済みます。" />
            <PhotoColumns
              cols={2}
              className="mt-8 md:mt-10"
              items={SERVICES.map((s) => ({ id: s.slot, title: s.title, text: s.desc, image: visual(s.slot), href: s.href }))}
            />
          </div>
        </section>

        {/* 料金 */}
        <section aria-labelledby="price-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading
              id="price-heading"
              title={`${a.name}で人気の看板と、金額の目安`}
              lead="看板の値段は全国どこでも同じです。取り付けの金額も、全国共通の目安でお見積もりします（すべて税込）。"
              action={
                <Link href={ROUTES.price} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
                  12種類の料金を見る
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
              }
            />
            <PriceRows rows={popular} className="mt-8 md:mt-10" />
            <div className="mt-12 md:mt-16">
              <SplitSection id="fee-heading" title="取り付けにかかる費用" lead="かかるものは、お見積もりのときに最初にすべてお見せします。あとから増えることはありません。" sticky={false}>
                <dl className="divide-y divide-border border-y border-border">
                  {INSTALLATION_FEES.map((f) => (
                    <div key={f.label} className="grid gap-x-8 gap-y-0.5 py-3.5 sm:grid-cols-[2fr_3fr] sm:items-baseline">
                      <dt className="jp text-base text-foreground">{jp(f.label)}</dt>
                      <dd className="jp text-[17px] font-black text-primary sm:text-right">{jp(f.value)}</dd>
                    </div>
                  ))}
                </dl>
              </SplitSection>
            </div>
          </div>
        </section>

        <PhotoCtaBand
          title={`${a.name}の店舗写真を送るだけで、製作費＋施工費の概算をお出しします`}
          subtitle="高所作業車や申請の要否もこの時点でお伝えします。製作のみのご依頼も歓迎です。"
          location={`area-${a.slug}`}
          st={`${a.name}の看板`}
        />

        {/* 看板の種類 */}
        <section aria-labelledby="types-heading" className="bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="types-heading" title="看板の種類から選ぶ" lead="写真・値段・大きさの選び方を、種類ごとにまとめています。" />
            <ul className="tiles-3 mt-8 md:mt-10">
              {signTypes.map((s) => (
                <li key={s.slug}>
                  <Link href={signTypePath(s.slug)} className="group block">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                      <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1280px) 390px, (min-width: 768px) 31vw, 46vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    </div>
                    <p className="mt-2.5 text-base font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-lg">{s.name}</p>
                    <p className="mt-0.5 text-[15px] font-bold text-accent md:text-base">{getPriceRow(s.slug)?.from ?? s.price}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-12 text-xl font-black leading-snug text-primary md:mt-16 md:text-2xl">業種から選ぶ</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={industryPath(i.slug)} className="inline-flex min-h-11 items-center rounded-full bg-card px-5 text-[15px] font-bold text-primary ring-1 ring-border transition-colors hover:bg-primary hover:text-primary-foreground md:text-base">
                    {i.name}の看板
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqSection items={withCommonFaqs(faqs, ["design", "measure", "payment", "warranty"])} title={`${a.name}でのご依頼、よくあるご質問`} location={`area-faq:${a.slug}`} />

        {/* 近隣 */}
        <section aria-labelledby="neighbor-heading" className="bg-secondary">
          <div className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-16">
            <SectionHeading
              id="neighbor-heading"
              title={`${a.region}のほかの地域`}
              action={
                <Link href={ROUTES.area} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
                  全国47都道府県を見る
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
              }
            />
            <ul className="mt-5 flex flex-wrap gap-2.5 md:mt-6">
              {neighbors.map((n) => (
                <li key={n.slug}>
                  <Link href={areaPath(n.slug)} className="inline-flex min-h-11 items-center rounded-full bg-card px-5 text-base font-bold text-primary ring-1 ring-border transition-colors hover:bg-primary hover:text-primary-foreground">
                    {n.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PageCta
          title={`${a.name}の看板、写真を送るだけで概算をお出しします。`}
          subtitle="設置場所の写真と、作りたい看板のイメージ（種類・サイズ・文言）をお送りください。製作費と施工費をまとめて翌営業日までにご案内します。"
          location={`area-${a.slug}`}
          st={`${a.name}の看板`}
        />
      </main>
      <SiteFooter />
    </div>
  )
}

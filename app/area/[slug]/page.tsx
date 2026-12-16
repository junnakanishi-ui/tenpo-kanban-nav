import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CloudSun, MapPin, Package, ShieldCheck, Trash2, Wrench } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { AREAS, AREA_SLUGS, REGION_NOTES, getArea } from "@/data/areas"
import { INSTALLATION_FEES } from "@/data/installation-fees"
import { PRICE_ROWS } from "@/data/price-guide"
import { signTypes } from "@/data/signTypes"
import { industries } from "@/data/industries"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, areaPath, industryPath, signTypePath } from "@/lib/routes"

export const dynamicParams = false

export function generateStaticParams() {
  return AREA_SLUGS.map((slug) => ({ slug }))
}

const HERO_IMG = "/images/sign-types/channel-letter/install-highwork.jpg"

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

const SERVICES = [
  { icon: Package, title: "製作のみ（全国発送）", desc: "取付金具・原寸テンプレート・説明書を同梱して発送。ご自身や地元の工務店での取り付けに。", href: ROUTES.productionOnly },
  { icon: Wrench, title: "製作＋施工", desc: "地域の協力職人が取り付けに伺います。高所作業車・申請代行・電気工事まで一式で。", href: ROUTES.installation },
  { icon: ShieldCheck, title: "看板の点検", desc: "落下事故と条例違反を防ぐ安全点検。写真付き報告書と自治体提出書類の作成。", href: ROUTES.inspection },
  { icon: Trash2, title: "看板の撤去・修理", desc: "閉店・移転の撤去と原状回復、LED交換や面板の張り替え。他社製の看板もOK。", href: ROUTES.removal },
]

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = getArea(slug)
  if (!a) notFound()
  const region = REGION_NOTES[a.region]
  const neighbors = AREAS.filter((x) => x.region === a.region && x.slug !== a.slug)
  const popular = PRICE_ROWS.filter((r) => ["plate-sign", "projecting-sign", "stand-sign", "channel-letter", "window-sign", "freestanding-sign"].includes(r.slug))
  const typeBySlug = Object.fromEntries(signTypes.map((s) => [s.slug, s]))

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
          eyebrow={`AREA / ${a.name}`}
          title={`${a.name}の看板製作・施工、\n製作のみも施工込みも対応します。`}
          lead={`${a.cities.join("・")}をはじめ${a.name}全域で、店舗看板のデザイン・製作・取り付け施工・点検・撤去に対応しています。窓口は${a.base}、現地には地域の協力職人が伺います。写真を送るだけで、製作費と施工費の概算を翌営業日までにご案内します。`}
          breadcrumbs={[{ label: "対応エリア", href: ROUTES.area }, { label: a.name }]}
          image={{ src: HERO_IMG, alt: `${a.name}での看板施工の様子` }}
          facts={[
            { label: "施工費", value: "33,000円〜（税込）" },
            { label: "窓口", value: a.base },
            { label: "対応", value: "製作・施工・点検・撤去" },
          ]}
          primary={{ label: "写真を送って見積もりを依頼", href: contactHref({ st: `${a.name}の看板` }) }}
          location={`area-${a.slug}`}
        />

        {/* 地域の特徴 */}
        <section aria-labelledby="local-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl bg-card p-6 ring-1 ring-border md:p-8">
                <p className="flex items-center gap-2 text-sm font-bold tracking-widest text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {a.name.toUpperCase()}
                </p>
                <h2 id="local-heading" className="mt-3 text-2xl font-black text-primary md:text-3xl">
                  {a.name}での対応について
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{a.note}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  主な対応エリア：{a.cities.join("、")} ほか{a.name}全域
                </p>
              </div>
              <div className="rounded-3xl bg-secondary p-6 md:p-8">
                <p className="flex items-center gap-2 text-sm font-bold tracking-widest text-accent">
                  <CloudSun className="h-4 w-4" aria-hidden="true" />
                  CLIMATE
                </p>
                <h3 className="mt-3 text-xl font-black text-primary">{a.region}の気候と看板づくりの注意点</h3>
                <p className="mt-2 text-sm font-bold text-primary">{region.climate}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{region.advice}</p>
              </div>
            </div>
          </div>
        </section>

        {/* サービス */}
        <section aria-labelledby="service-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="service-heading" eyebrow="SERVICES" title={`${a.name}で承っていること`} lead="新しい看板の製作から、今ある看板の点検・修理・撤去まで。窓口はひとつです。" />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <Link href={s.href} className="flex h-full flex-col rounded-2xl bg-card p-6 ring-1 ring-border transition-colors hover:bg-secondary">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                      <s.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-black text-primary">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                    <p className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                      詳しく見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 料金 */}
        <section aria-labelledby="price-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="price-heading" eyebrow="PRICE" title={`${a.name}で人気の看板と価格の目安`} lead="製作費は全国共通、施工費も全国一律の目安です。税込。" />
            <div className="mt-10 overflow-x-auto rounded-2xl bg-card ring-1 ring-border md:mt-12">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-5 py-4 font-bold">看板の種類</th>
                    <th className="px-5 py-4 font-bold">製作費（製作のみ）</th>
                    <th className="px-5 py-4 font-bold">施工込みの目安</th>
                    <th className="px-5 py-4 font-bold"></th>
                  </tr>
                </thead>
                <tbody>
                  {popular.map((r) => (
                    <tr key={r.slug} className="border-b border-border last:border-0">
                      <td className="px-5 py-4 font-bold text-primary">{r.name}</td>
                      <td className="px-5 py-4 text-foreground/85">{r.production}</td>
                      <td className="px-5 py-4 font-black text-primary">{r.withInstall}</td>
                      <td className="px-5 py-4 text-right">
                        <Link href={signTypePath(r.slug)} className="whitespace-nowrap text-xs font-bold text-primary underline-offset-4 hover:underline">
                          詳しく →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {INSTALLATION_FEES.map((f) => (
                <div key={f.label} className="rounded-2xl bg-card p-4 ring-1 ring-border">
                  <p className="text-xs font-bold text-muted-foreground">{f.label}</p>
                  <p className="mt-1 text-lg font-black text-primary">{f.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link href={ROUTES.price} className="text-sm font-bold text-primary underline-offset-4 hover:underline">
                すべての看板の料金目安を見る →
              </Link>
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
        <section aria-labelledby="types-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="types-heading" eyebrow="SIGN TYPES" title="看板の種類から選ぶ" lead="価格・事例・サイズの選び方を、種類ごとに詳しく解説しています。" />
            <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-4">
              {signTypes.filter((s) => s.ready).slice(0, 8).map((s) => (
                <li key={s.slug}>
                  <Link href={signTypePath(s.slug)} className="group block overflow-hidden rounded-2xl bg-card ring-1 ring-border">
                    <div className="relative aspect-[4/3] bg-muted">
                      <Image src={s.img} alt={s.alt} fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-black text-primary">{s.name}</p>
                      <p className="mt-0.5 text-xs text-accent">{s.price}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={industryPath(i.slug)} className="inline-flex rounded-full bg-card px-4 py-2 text-xs font-bold text-primary ring-1 ring-border hover:bg-secondary">
                    {i.name}の看板
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqSection items={faqs} lead={`${a.name}でのご依頼についてよく寄せられる質問にお答えします`} />

        {/* 近隣 */}
        <section aria-labelledby="neighbor-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14">
            <h2 id="neighbor-heading" className="text-center text-sm font-bold tracking-widest text-accent">
              {a.region}のほかの対応エリア
            </h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {neighbors.map((n) => (
                <li key={n.slug}>
                  <Link href={areaPath(n.slug)} className="inline-flex rounded-full bg-card px-4 py-2 text-sm font-bold text-primary ring-1 ring-border hover:bg-secondary">
                    {n.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={ROUTES.area} className="inline-flex rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
                  全国の対応エリア一覧
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <PageCta
          title={`${a.name}の看板、写真を送るだけで概算をお出しします。`}
          subtitle="設置場所の写真と、作りたい看板のイメージ（種類・サイズ・文言）をお送りください。製作費と施工費をまとめて翌営業日までにご案内します。"
          location={`area-${a.slug}`}
          st={`${a.name}の看板`}
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

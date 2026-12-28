import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Band } from "@/components/service/blocks"
import { SignMap } from "@/components/explain/sign-map"
import { PageHero } from "@/components/site/page-hero"
import { EcBand } from "@/components/site/ec-band"
import { PageCta, PhotoCtaBand } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { CtaLink } from "@/components/site/cta-link"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { PriceFormula } from "@/components/price/price-formula"
import { PriceRows } from "@/components/price/price-rows"
import { BUDGET_GROUPS, PRICE_ROWS, SET_PLANS, SAVING_TIPS } from "@/data/price-guide"
import { INSTALLATION_FEES, DESIGN_FEES } from "@/data/installation-fees"
import { signTypes } from "@/data/signTypes"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, signTypePath } from "@/lib/routes"
import { visual, type VisualSlotId } from "@/lib/visual"
import { jp, Jp } from "@/components/site/jp"
import { contactHref } from "@/lib/contact-href"
import { withCommonFaqs } from "@/data/common-faqs"

/** 「看板を安く、効果的に作るコツ」の写真（SAVING_TIPS の並び順） */
const TIP_SLOTS: VisualSlotId[] = ["price-tip-data", "price-tip-diy", "price-tip-bundle", "price-tip-ec"]

export const metadata: Metadata = pageMetadata({
  title: "店舗看板の料金目安｜看板12種の製作費・施工費・予算別の選び方｜店舗看板ナビ",
  description:
    "店舗看板の価格を種類別・予算別に一覧。のぼり1,562円〜、店頭幕7,040円〜、プレート看板6,800円〜、突き出し看板25,190円〜、カルプ文字39,160円〜、チャンネル文字約14万円〜、自立看板45,210円〜。施工費33,000円〜・デザイン費5,500円〜の内訳と、安く作るコツ、予算別のおすすめセットもご案内。すべて税込。",
  path: ROUTES.price,
})

const FAQS: FaqItem[] = [
  { id: "tax", question: "表示価格は税込ですか？", answer: "はい、サイト内の価格はすべて税込です。製作費のほか、施工込みの場合は施工費・諸経費・高所作業車などの費用を事前にすべて明記します。" },
  { id: "why-range", question: "「〜」と幅があるのはなぜ？", answer: "看板はサイズ・素材・加工・文字数で価格が変わるオーダー品だからです。各看板ページの概算シミュレーションでサイズと仕様を選ぶと、より具体的な金額がわかります。写真をお送りいただければ翌営業日までに正式な概算をお返しします。" },
  { id: "install-fee", question: "施工費はどう決まりますか？", answer: "職人1名・半日の作業で33,000円〜、諸経費5,500円〜が基本です。2階以上の高所は高所作業車（33,000〜66,000円）、チャンネル文字は配線を含めて66,000円〜、自立看板は基礎工事込みで55,000円〜110,000円〜が目安です。" },
  { id: "design-fee", question: "デザイン料はかかりますか？", answer: "入稿データがあればかかりません。デザイン制作をご依頼の場合は、文字だけのレイアウトで5,500円〜、ロゴ・写真入りで8,800円〜、オリジナルデザインで13,200〜22,000円が目安です。" },
  { id: "other-cost", question: "ほかに費用はかかりますか？", answer: "送料（全国一律1,870円〜）、屋外広告物許可や道路使用許可が必要な場合の申請代行費（33,000円〜）、既存看板の撤去費（33,000円〜）がかかる場合があります。いずれもお見積もり時に事前にご案内し、あとから追加することはありません。" },
  { id: "compare", question: "相見積もりの参考にしてもいいですか？", answer: "もちろんです。お見積もりは無料で、ご注文いただかなくても費用はかかりません。他社様のお見積もりと比較して、仕様の違いなどご不明な点があればご説明します。" },
]

export default function PricePage() {
  const typeBySlug = Object.fromEntries(signTypes.map((s) => [s.slug, s]))
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          title={"店舗看板の料金目安。\n種類別・予算別にひと目で。"}
          lead="看板12種類の製作費と取り付け費の目安を、種類別・予算別にまとめました（すべて税込）。サイズと仕様を選ぶだけの概算シミュレーションも使えます。"
          breadcrumbs={[{ label: "料金の目安" }]}
          facts={[
            { label: "いちばん安い看板", value: "のぼり 1,562円〜" },
            { label: "定番の壁面看板", value: "プレート 6,800円〜" },
            { label: "施工費", value: "33,000円〜" },
          ]}
          primary={{ label: "写真を送って概算をもらう", href: ROUTES.contact }}
          tertiary={{ label: "30秒 看板診断", href: ROUTES.diagnosis }}
          location="price"
        />

        {/* どこに、いくら */}
        <Band id="map" labelledBy="map-heading">
          <SectionHeading id="map-heading" title="お店のどこに、いくらの看板が付く？" lead="よく選ばれる4か所と、いちばん小さいサイズの金額です。1つだけでも頼めます。" />
          <SignMap className="mt-8 md:mt-10" />
        </Band>

        {/* 金額の仕組み */}
        <section id="how" aria-labelledby="how-heading" className="scroll-mt-20 bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading
              id="how-heading"
              title="看板の金額は、この3つの合計です"
              lead="全部頼む必要はありません。データがあればデザイン費はゼロ、自分で付ければ取り付け費もゼロ。必要なところだけ頼めます。"
            />
            <PriceFormula className="mt-8 md:mt-10" />
          </div>
        </section>

        {/* 種類別 */}
        <section id="by-type" aria-labelledby="type-heading" className="scroll-mt-20 bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="type-heading" title="12種類の看板、いくらから？" lead="いちばん小さいサイズからの目安です。看板の名前を押すと、大きさごとの金額と写真が見られます。" />
            <PriceRows rows={PRICE_ROWS} className="mt-8 md:mt-10" />
            <p className="mt-5 text-[15px] leading-[1.8] text-foreground">
              すべて税込です。取り付けまでの金額は、よくある大きさで職人が1回伺う場合の目安です。高い場所で使う作業車・役所への申請・電気の工事が必要なときは別にかかり、先に必ずお伝えします。
            </p>
          </div>
        </section>

        {/* 予算別 */}
        <section id="by-budget" aria-labelledby="budget-heading" className="scroll-mt-20 bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="budget-heading" title="その予算で、ここまでできます" lead="金額だけ教えていただければ、その中でいちばん人の目に留まる組み合わせをご提案します。" />
            <div className="mt-8 space-y-14 md:mt-10 md:space-y-20">
              {BUDGET_GROUPS.map((g, i) => (
                <div key={g.id} id={g.id} className="grid scroll-mt-24 items-start gap-6 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                      <Image src={g.img} alt={g.alt} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 94vw" className="object-cover" />
                    </div>
                    <p className="mt-4 hidden text-base leading-[1.85] text-foreground lg:block">{g.desc}</p>
                  </div>
                  <div className="lg:col-span-6">
                    <h3 className="text-[1.75rem] font-black leading-tight text-primary md:text-4xl">{g.label}</h3>
                    <p className="mt-2 text-lg font-bold leading-snug text-accent">
                      <Jp>{g.catch}</Jp>
                    </p>
                    <p className="mt-3 text-base leading-[1.85] text-foreground lg:hidden">{g.desc}</p>
                    <ul className="mt-4 divide-y divide-border border-y border-border">
                      {g.items.map((it) => (
                        <li key={it.slug + it.spec}>
                          <Link href={signTypePath(it.slug)} className="group flex items-center justify-between gap-4 py-3.5">
                            <span className="min-w-0">
                              <span className="block text-[17px] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4">{typeBySlug[it.slug]?.name ?? it.slug}</span>
                              <span className="mt-0.5 block text-[15px] leading-[1.6] text-foreground">{it.spec}</span>
                            </span>
                            <span className="shrink-0 whitespace-nowrap text-lg font-black text-primary">{it.price}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PhotoCtaBand
          title="写真と予算を送るだけで、その予算でできる最適なプランをご提案します"
          subtitle="「5万円以内でまず1つ」「オープンに合わせて一式で30万円」など、予算感だけでも大丈夫です。"
          location="price"
        />

        {/* セットプラン */}
        <section id="sets" aria-labelledby="sets-heading" className="scroll-mt-20 bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="sets-heading" title="まとめて頼むと、取り付け費は1回分" lead="お店を開くときによくある組み合わせです。同じ日にまとめて付けるので、職人の出張費や送料が1回分で済みます。" />
            <ul className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-3">
              {SET_PLANS.map((p) => (
                <li key={p.id} className="flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border md:max-lg:grid md:max-lg:grid-cols-[2fr_3fr]">
                  <div className="relative aspect-[3/2] bg-muted md:max-lg:aspect-auto">
                    <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 768px) 40vw, 94vw" className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-full bg-primary px-3.5 py-1 text-[15px] font-bold text-primary-foreground">{p.forWhom}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <h3 className="text-[1.375rem] font-black leading-snug text-primary">
                      <Jp>{p.title}</Jp>
                    </h3>
                    <p className="mt-1.5 text-3xl font-black leading-tight text-primary">{p.total}</p>
                    <p className="mt-3 text-base leading-[1.8] text-foreground">{p.desc}</p>
                    <ul className="mb-6 mt-4 divide-y divide-border border-y border-border">
                      {p.items.map((it) => (
                        <li key={it.label} className="flex items-baseline justify-between gap-3 py-2.5 text-base">
                          <span className="min-w-0 text-foreground">{it.label}</span>
                          <span className="shrink-0 whitespace-nowrap font-bold text-primary">{it.price}</span>
                        </li>
                      ))}
                    </ul>
                    <CtaLink
                      href={contactHref({ st: p.title, choice: "製作＋施工" })}
                      location={`price-set:${p.id}`}
                      className="mt-auto inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-5 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
                    >
                      このセットで相談する
                      <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
                    </CtaLink>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 施工費・デザイン費 */}
        <section id="fees" aria-labelledby="fees-heading" className="scroll-mt-20 bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SplitSection
              id="fees-heading"
              title="見積書に出てくる、費用の中身"
              lead="あとから金額が増えないように、かかるものは最初にすべてお見せします。わからない項目は、そのまま聞いてください。"
              aside={
                <Link href={ROUTES.installation} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
                  全国の取り付けについて
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
              }
            >
              <div className="space-y-10">
                {[
                  { title: "取り付け・そのほか", rows: INSTALLATION_FEES },
                  { title: "デザイン（印刷用のデータがあれば0円）", rows: DESIGN_FEES },
                  { title: "送料（看板だけ頼むとき）", rows: [{ label: "全国どこでも同じ。大きいものは変わります", value: "1,870円〜" }] },
                ].map((g) => (
                  <div key={g.title}>
                    <h3 className="text-xl font-black leading-snug text-primary">
                      <Jp>{g.title}</Jp>
                    </h3>
                    <dl className="mt-3 divide-y divide-border border-y border-border">
                      {g.rows.map((f) => (
                        <div key={f.label} className="grid gap-x-8 gap-y-0.5 py-3.5 sm:grid-cols-[2fr_3fr] sm:items-baseline">
                          <dt className="jp text-base text-foreground">{jp(f.label)}</dt>
                          <dd className="jp text-[17px] font-black text-primary sm:text-right">{jp(f.value)}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </SplitSection>
          </div>
        </section>

        {/* 安くするコツ */}
        <section aria-labelledby="tips-heading" className="bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="tips-heading" title="看板を安く作る、4つのコツ" lead="同じ看板でも、頼み方で数万円変わります。" />
            <PhotoColumns
              cols={2}
              className="mt-8 md:mt-10"
              items={SAVING_TIPS.map((t, i) => ({
                id: t.title,
                title: t.title,
                text: t.desc,
                image: visual(TIP_SLOTS[i % TIP_SLOTS.length]),
                href: t.href,
              }))}
            />
          </div>
        </section>

        <FaqSection items={withCommonFaqs(FAQS, ["small", "measure", "payment", "warranty"])} title="料金の、よくあるご質問" location="price-faq" className="bg-background" />
        <EcBand location="price" />
        <LpRelatedGuides slugs={["sign-cost", "sign-estimate-guide", "useful-life-and-depreciation"]} title="看板の費用について、もっと詳しく" className="bg-background" />

        <PageCta
          title="正確な金額は、写真を送れば翌営業日までに。"
          subtitle="設置場所の写真と、希望の看板・予算感をお送りください。製作のみ・施工込みの両方の金額を、追加費用の有無まで含めてご案内します。"
          location="price"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

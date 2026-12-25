import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calculator } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { PhotoCard } from "@/components/site/photo-card"
import { BUDGET_GROUPS, PRICE_ROWS, SET_PLANS, SAVING_TIPS } from "@/data/price-guide"
import { INSTALLATION_FEES, DESIGN_FEES } from "@/data/installation-fees"
import { signTypes } from "@/data/signTypes"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, signTypePath } from "@/lib/routes"
import { visual, type VisualSlotId } from "@/lib/visual"
import { jp, Jp } from "@/components/site/jp"
import { cardGrid } from "@/lib/card-grid"

/** 「看板を安く、効果的に作るコツ」の写真（SAVING_TIPS の並び順） */
const TIP_SLOTS: VisualSlotId[] = ["price-tip-data", "price-tip-diy", "price-tip-bundle", "price-tip-ec"]

export const metadata: Metadata = pageMetadata({
  title: "店舗看板の料金目安｜看板11種の製作費・施工費・予算別の選び方｜店舗看板ナビ",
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
          eyebrow="PRICE GUIDE"
          title={"店舗看板の料金目安。\n種類別・予算別にひと目で。"}
          lead="看板11種類の製作費と施工費の目安を、種類別・予算別にまとめました（すべて税込）。サイズと仕様を選ぶだけの概算シミュレーションも使えます。"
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

        {/* 種類別早見表 */}
        <section id="by-type" aria-labelledby="type-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="type-heading" eyebrow="BY TYPE" title="看板の種類別・価格早見表" lead="製作費は最小サイズからの目安、施工込みは代表的なサイズで施工した場合の目安です。" />
            <div className="mt-10 overflow-x-auto rounded-2xl bg-card ring-1 ring-border md:mt-12">
              <table className="w-full min-w-[820px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-5 py-4 font-bold">看板の種類</th>
                    <th className="px-5 py-4 font-bold">製作費（税込）</th>
                    <th className="px-5 py-4 font-bold">施工込みの目安</th>
                    <th className="px-5 py-4 font-bold">納期</th>
                    <th className="px-5 py-4 font-bold">向いている用途</th>
                    <th className="px-5 py-4 font-bold"></th>
                  </tr>
                </thead>
                <tbody>
                  {PRICE_ROWS.map((r) => (
                    <tr key={r.slug} className="border-b border-border last:border-0">
                      <td className="px-5 py-4 font-bold text-primary">
                        <Link href={signTypePath(r.slug)} className="underline-offset-4 hover:underline">{r.name}</Link>
                      </td>
                      <td className="px-5 py-4 font-black text-primary">{r.production}</td>
                      <td className="px-5 py-4 text-primary">{r.withInstall}</td>
                      <td className="px-5 py-4 text-muted-foreground">{r.leadTime}</td>
                      <td className="px-5 py-4 text-muted-foreground">{r.note}</td>
                      <td className="px-5 py-4 text-right">
                        <Link href={`${signTypePath(r.slug)}#estimate`} className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold text-primary underline-offset-4 hover:underline">
                          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                          概算を計算
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              ※製作費は当社通販サイト・運営店舗の販売価格をもとにした目安で、サイズ・仕様により変動します。※施工込みの目安には施工費・諸経費を含み、高所作業車・申請・電源工事は含みません。
            </p>
          </div>
        </section>

        {/* 予算別 */}
        <section id="by-budget" aria-labelledby="budget-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="budget-heading" eyebrow="BY BUDGET" title="予算別・できること" lead="ご予算をお伝えいただければ、その範囲で最も集客効果の高い組み合わせをご提案します。" />
            <div className="mt-10 space-y-6 md:mt-12">
              {BUDGET_GROUPS.map((g) => (
                <div key={g.id} id={g.id} className="scroll-mt-24 overflow-hidden rounded-3xl bg-card ring-1 ring-border">
                  <div className="grid md:grid-cols-12">
                    <div className="relative aspect-[16/10] bg-muted md:col-span-4 md:aspect-auto md:min-h-[240px]">
                      <Image src={g.img} alt={g.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-4">
                        <p className="text-2xl font-black text-primary-foreground">{g.label}</p>
                        <p className="text-xs text-primary-foreground/90">{g.range}</p>
                      </div>
                    </div>
                    <div className="p-6 md:col-span-8 md:p-8">
                      <p className="font-bold text-primary">{g.catch}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.desc}</p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {g.items.map((it) => {
                          const t = typeBySlug[it.slug]
                          return (
                            <li key={it.slug + it.spec}>
                              <Link href={signTypePath(it.slug)} className="flex items-center justify-between gap-3 rounded-xl bg-muted/60 px-4 py-3 text-sm transition-colors hover:bg-secondary">
                                <span>
                                  <span className="font-bold text-primary">{t?.name ?? it.slug}</span>
                                  <span className="block text-xs text-muted-foreground">{it.spec}</span>
                                </span>
                                <span className="whitespace-nowrap font-black text-primary">{it.price}</span>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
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
        <section id="sets" aria-labelledby="sets-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="sets-heading" eyebrow="SET PLANS" title="まとめて頼むと、施工費は1回分" lead="オープン時によくある組み合わせの合計目安です。複数の看板を同時に施工すると、施工費・送料がまとまります。" />
            <div className="mt-10 grid gap-5 md:grid-cols-3 md:mt-12">
              {SET_PLANS.map((p) => (
                <div key={p.id} className="flex flex-col rounded-2xl bg-card p-6 ring-1 ring-border">
                  <p className="text-xs font-bold tracking-widest text-accent">{p.eyebrow}</p>
                  <h3 className="mt-2 text-xl font-black text-primary"><Jp>{p.title}</Jp></h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {p.items.map((it) => (
                      <li key={it.label} className="flex items-center justify-between gap-3 border-b border-border py-1.5 last:border-0">
                        <span className="text-primary">{it.label}</span>
                        <span className="whitespace-nowrap text-muted-foreground">{it.price}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-xl bg-secondary p-4">
                    <p className="text-xs font-bold text-muted-foreground">合計目安（税込）</p>
                    <p className="text-2xl font-black text-primary">{p.total}</p>
                  </div>
                  <Link href={`${ROUTES.contact}?st=${encodeURIComponent(p.title)}`} className="mt-4 inline-flex items-center justify-center gap-1 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5">
                    このセットで相談する <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 施工費・デザイン費 */}
        <section id="fees" aria-labelledby="fees-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="fees-heading" eyebrow="FEES" title="施工費・デザイン費の内訳" lead="見積もりに出てくる項目の目安です。あとから追加費用が出ないよう、事前にすべてご案内します。" />
            <div className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-2">
              <div>
                <h3 className="text-lg font-black text-primary"><Jp>施工費・付帯費用</Jp></h3>
                <dl className="mt-4 space-y-2">
                  {INSTALLATION_FEES.map((f) => (
                    <div key={f.label} className="flex items-center justify-between gap-4 rounded-xl bg-card px-4 py-3 ring-1 ring-border">
                      <dt className="jp min-w-0 text-sm text-primary">{jp(f.label)}</dt>
                      <dd className="jp min-w-0 text-right text-sm font-black text-primary">{jp(f.value)}</dd>
                    </div>
                  ))}
                </dl>
                <Link href={ROUTES.installation} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline">
                  全国施工についてくわしく <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div>
                <h3 className="text-lg font-black text-primary"><Jp>デザイン費（入稿データがあれば不要）</Jp></h3>
                <dl className="mt-4 space-y-2">
                  {DESIGN_FEES.map((f) => (
                    <div key={f.label} className="flex items-center justify-between gap-4 rounded-xl bg-card px-4 py-3 ring-1 ring-border">
                      <dt className="jp min-w-0 text-sm text-primary">{jp(f.label)}</dt>
                      <dd className="jp min-w-0 text-right text-sm font-black text-primary">{jp(f.value)}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 rounded-xl bg-card px-4 py-3 ring-1 ring-border">
                  <p className="text-sm text-primary">送料（製作のみの場合）</p>
                  <p className="text-sm font-black text-primary">全国一律 1,870円〜（サイズにより変動）</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 安くするコツ */}
        <section aria-labelledby="tips-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="tips-heading" eyebrow="TIPS" title="看板を安く、効果的に作るコツ" />
            <ul className={`${cardGrid(SAVING_TIPS.length)} mt-10 md:mt-12`}>
              {SAVING_TIPS.map((t, i) => (
                <li key={t.title}>
                  <PhotoCard
                    image={visual(TIP_SLOTS[i % TIP_SLOTS.length])}
                    title={t.title}
                    badge={`TIP ${String(i + 1).padStart(2, "0")}`}
                    href={t.href}
                    linkLabel="くわしく"
                    className="h-full"
                  >
                    {t.desc}
                  </PhotoCard>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <LpRelatedGuides slugs={["sign-cost", "sign-estimate-guide", "useful-life-and-depreciation"]} title="看板の費用について、もっと詳しく" className="bg-muted/50" />
        <FaqSection items={FAQS} lead="料金についてよく寄せられる質問にお答えします" />

        <PageCta
          title="正確な金額は、写真を送れば翌営業日までに。"
          subtitle="設置場所の写真と、希望の看板・予算感をお送りください。製作のみ・施工込みの両方の金額を、追加費用の有無まで含めてご案内します。"
          location="price"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

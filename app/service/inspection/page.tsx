import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { INSPECTION_FEES } from "@/data/service-fees"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guidePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { PhotoCard } from "@/components/site/photo-card"

const HERO_IMG = "/images/sign-types/channel-letter/install-anchor.jpg"
const ST = "/images/sign-types"

export const metadata: Metadata = pageMetadata({
  title: "看板の点検は全国対応｜屋外広告物の安全点検・落下防止・自治体への報告書作成｜店舗看板ナビ",
  description:
    "看板の安全点検を47都道府県で承ります。目視点検＋写真付き報告書16,500円〜、取付部・電気系統まで確認する詳細点検33,000円〜、自治体へ提出する屋外広告物の点検報告書の作成も対応。突き出し看板・電飾看板・自立看板の落下事故と条例違反を防ぎます。点検後の修理・撤去もそのまま依頼可能。",
  path: ROUTES.inspection,
  image: HERO_IMG,
  imageAlt: "看板の取付部を確認する点検作業",
})

const WHY = [
  {
    img: visual("inspect-why-fall"),
    title: "落下事故は“ある日突然”起きる",
    desc: "突き出し看板のブラケットのサビ、電飾看板の面板の割れ、アンカーの緩み。外から見えない劣化が10年前後で限界を迎え、強風の日に落下します。被害者が出れば所有者の責任です。",
  },
  {
    img: visual("inspect-why-law"),
    title: "多くの自治体で点検が義務に",
    desc: "2015年の札幌の看板落下事故以降、一定規模以上の屋外広告物に有資格者による定期点検と報告を義務づける自治体が増えています。許可更新時に点検報告書を求められるケースも一般的です。",
  },
  {
    img: visual("inspect-why-cost"),
    title: "点検は修理より圧倒的に安い",
    desc: "早期に見つかった緩みやLEDの劣化は数万円で直せます。落下してから作り直せば十数万円〜、事故が起きれば損害賠償。年1回の目視点検と3年に1回の専門点検が目安です。",
  },
]

const CHECKLIST = [
  { area: "取付部・構造", items: ["アンカー・ボルトの緩み、抜け", "ブラケット・支柱のサビ、腐食、変形", "溶接部のひび割れ", "壁面・下地の劣化、雨水の浸入跡"] },
  { area: "看板本体・表示面", items: ["アクリル・FFシートの割れ、ゆるみ", "面板のたわみ、外れかけ", "シートの剥がれ、浮き、退色", "文字・パーツの脱落、接着の劣化"] },
  { area: "電気設備", items: ["LED・蛍光灯の不点灯、ちらつき", "電源・配線の被覆の劣化、水の浸入", "漏電ブレーカーの作動確認", "タイマー・点灯回路の動作"] },
  { area: "周辺環境・法令", items: ["道路・隣地へのはみ出し", "許可の有効期限、表示の有無", "通行人・車両への安全距離", "台風・積雪への耐性"] },
]

const TARGETS = [
  { name: "突き出し看板・袖看板", risk: "最も落下事故が多い。ブラケットの腐食とアンカーの緩みが典型", img: `${ST}/projecting-sign/install-highwork.jpg` },
  { name: "電飾看板・チャンネル文字", risk: "面板の割れ・配線の劣化・不点灯。感電や火災のリスクも", img: `${ST}/channel-letter/make-wiring.jpg` },
  { name: "自立看板・ポールサイン", risk: "基礎の沈下、支柱のサビ、強風での倒壊。高さ4m超は特に注意", img: `${ST}/freestanding-sign/const-anchor.jpg` },
  { name: "パラペット・壁面の大型看板", risk: "枠のサビ、パネルの浮き。高所のため外からでは劣化が見えない", img: `${ST}/channel-letter/install-crane.jpg` },
]

const FLOW = [
  { n: "01", title: "写真と住所を送る", desc: "看板の全体写真と取付部のアップ、設置住所をLINEかフォームで。複数店舗もまとめてどうぞ。", img: { src: "/images/photo-guide/storefront-wide.jpg", alt: "看板の全体が写るように正面から撮った店舗の写真" } },
  { n: "02", title: "点検内容と費用をご案内", desc: "看板の種類・高さから、目視点検か詳細点検か、高所作業車の要否を判断して翌営業日までにお見積もり。", img: { src: `${ST}/window-sign/flow-consult.jpg`, alt: "タブレットで点検内容と費用の案内を確認する店舗スタッフ" } },
  { n: "03", title: "現地で点検", desc: "地域の協力職人が伺い、取付部・本体・電気系統を確認。営業に支障が出ない時間帯で調整します。", img: { src: `${ST}/projecting-sign/install-scaffold.jpg`, alt: "足場を組んで店舗の看板と取付部を確認する職人" } },
  { n: "04", title: "写真付き報告書をお渡し", desc: "劣化箇所の写真と所見、緊急度（すぐ対応／1年以内／経過観察）を明記。自治体提出用の書類も作成できます。", img: visual("inspect-flow-report") },
  { n: "05", title: "必要なら修理・撤去へ", desc: "点検費用を差し引いて修理・LED交換・撤去をご案内。問題がなければ「異常なし」の報告だけで終了です。", img: { src: `${ST}/plate-sign/flow/flow-06-installation.jpg`, alt: "作業を終えた看板を見上げて状態を確認する職人" } },
]

const AFTER = [
  { img: visual("repair-menu-led"), title: "修理・LED交換", desc: "緩みの増し締め、ブラケット交換、不点灯のLED・電源交換、面板の張り替え。", href: ROUTES.repair, label: "修理・リニューアルを見る" },
  { img: visual("inspect-after-removal"), title: "撤去・処分", desc: "危険な看板、使っていない看板は撤去・処分。壁の補修まで対応します。", href: ROUTES.removal, label: "看板撤去を見る" },
  { img: { src: `${ST}/channel-letter/gallery-orvena-lit.jpg`, alt: "LEDで店名が明るく光る、作り替えた店舗の看板（夜）" }, title: "作り替え・新設", desc: "寿命を迎えた看板は、最新のLED仕様で作り替え。製作から施工まで一式で。", href: ROUTES.signTypes, label: "看板の種類と価格を見る" },
]

const FAQS: FaqItem[] = [
  {
    id: "obligation",
    question: "うちの看板は点検が義務ですか？",
    answer:
      "屋外広告物条例は自治体ごとに異なり、多くの自治体では一定の大きさや高さを超える看板に定期点検と報告を求めています。義務の有無にかかわらず、所有者には落下事故の責任があります。写真と住所をお送りいただければ、該当しそうな条例と点検の必要性をご案内します。",
  },
  {
    id: "price",
    question: "点検費用はいくらですか？",
    answer:
      "小型・低所の看板なら目視点検＋写真付き報告書で16,500円〜、取付部や電気系統まで確認する詳細点検は33,000円〜が目安です。2階以上は高所作業車（33,000〜66,000円）が加わります。複数店舗・複数看板はまとめて割引しますので、まずは写真をお送りください。",
  },
  {
    id: "qualified",
    question: "有資格者による点検報告書は作れますか？",
    answer:
      "はい。屋外広告士などの有資格者の所見付きの点検報告書と、自治体へ提出する書類の作成（11,000円〜）に対応しています。許可の更新時期に合わせてスケジュールを組むこともできます。",
  },
  {
    id: "other-company",
    question: "他社で作った看板でも点検してもらえますか？",
    answer:
      "もちろんです。製作元がわからない看板、何年前に付けたかわからない看板でも構いません。点検後の修理・部材交換も対応します。",
  },
  {
    id: "area",
    question: "地方の店舗でも来てもらえますか？",
    answer:
      "47都道府県すべてに対応しています。名古屋・東京・千葉・大阪・福岡・札幌の拠点と、グループ全国50拠点以上のネットワーク、各地域の協力職人が伺います。離島・山間部は交通費が別途かかる場合があります。",
  },
  {
    id: "after",
    question: "点検で問題が見つかったらどうなりますか？",
    answer:
      "報告書に緊急度を明記し、修理・LED交換・撤去のお見積もりを点検費用を差し引いてご案内します。もちろん、修理を別の業者に頼んでいただいても構いません。報告書はそのままお使いいただけます。",
  },
]

export default function InspectionPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: "看板の安全点検サービス（全国対応）",
          description: metadata.description ?? "",
          path: ROUTES.inspection,
          image: HERO_IMG,
        })}
      />
      <main>
        <PageHero
          eyebrow="SIGN INSPECTION"
          title={"看板の点検、全国どこでも。\n落下事故と条例違反を、起きる前に防ぐ。"}
          lead="突き出し看板・電飾看板・自立看板は、外から見えない取付部や配線から劣化します。有資格者の所見付きで、取付部・本体・電気系統を点検し、写真付きの報告書をお渡しします。自治体へ提出する点検報告書の作成も対応。点検後の修理・撤去もそのままご依頼いただけます。"
          breadcrumbs={[{ label: "看板点検" }]}
          image={{ src: HERO_IMG, alt: "看板の取付部を確認する点検作業" }}
          badges={["全国47都道府県対応", "写真付き報告書", "他社製の看板もOK"]}
          facts={[
            { label: "目視点検＋報告書", value: "16,500円〜" },
            { label: "詳細点検", value: "33,000円〜" },
            { label: "対応エリア", value: "全国47都道府県" },
          ]}
          primary={{ label: "点検の見積もりを依頼", href: contactHref({ st: "看板の点検" }) }}
          lineLabel="LINEで看板の写真を送る"
          location="inspection"
        />

        <section aria-labelledby="why-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="why-heading" eyebrow="WHY" title="看板の点検が必要な3つの理由" lead="看板は設置して終わりではありません。所有者には安全に保つ責任があり、多くの自治体が定期点検を求めています。" />
            <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
              {WHY.map((w, i) => (
                <PhotoCard key={w.title} image={w.img} title={w.title} badge={`REASON ${String(i + 1).padStart(2, "0")}`} sizes="(min-width: 768px) 33vw, 100vw">
                  {w.desc}
                </PhotoCard>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              条例の内容や点検義務の詳細は
              <Link href={guidePath("sign-inspection-guide")} className="mx-1 font-bold text-primary underline decoration-accent underline-offset-4">
                看板の点検義務と安全点検ガイド
              </Link>
              で解説しています。
            </p>
          </div>
        </section>

        <section aria-labelledby="check-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="check-heading" eyebrow="CHECKLIST" title="点検で確認すること" lead="外からの見た目だけでなく、取付部・電気系統・法令面まで確認して報告書にまとめます。" />
            <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
              {CHECKLIST.map((c, i) => (
                <div key={c.area} className="rounded-2xl bg-card p-6 ring-1 ring-border">
                  <h3 className="flex items-baseline gap-2 font-black text-primary">
                    <span className="text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {c.area}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {c.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-foreground/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="target-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="target-heading" eyebrow="TARGETS" title="特に点検をおすすめする看板" lead="設置から5年以上経っている、強風の後に音がする、夜に一部が点かない。ひとつでも当てはまれば点検のタイミングです。" />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
              {TARGETS.map((t) => (
                <li key={t.name} className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
                  <div className="relative aspect-[4/3] bg-muted">
                    <Image src={t.img} alt={t.name} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-black text-primary">{t.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.risk}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PhotoCtaBand
          title="看板の写真を送るだけで、点検の要否と費用をお答えします"
          subtitle="全体と取付部のアップを各1枚。「異常なし」と判断できる場合は、その旨を無料でお伝えします。"
          location="inspection"
          st="看板の点検"
        />

        <section id="fees" aria-labelledby="fees-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="fees-heading" eyebrow="FEES" title="点検費用の目安" lead="税込の目安です。写真をお送りいただければ、高所作業車の要否を含めて事前に確定します。" />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
              {INSPECTION_FEES.map((f) => (
                <div key={f.label} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                  <p className="text-xs font-bold text-muted-foreground">{f.label}</p>
                  <p className="mt-1 text-xl font-black text-primary">{f.value}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">※点検後に修理・撤去をご依頼いただいた場合、点検費用は差し引いてご案内します。※離島・一部山間部は交通費が別途かかる場合があります。</p>
          </div>
        </section>

        <section aria-labelledby="flow-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="flow-heading" eyebrow="FLOW" title="点検の流れ" lead="ご相談から報告書のお渡しまで、通常1〜2週間です。" />
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 md:grid-cols-3 lg:grid-cols-5">
              {FLOW.map((s) => (
                <li key={s.n} className="flex gap-4 rounded-2xl bg-card p-3 ring-1 ring-border sm:flex-col sm:gap-0 sm:overflow-hidden sm:p-0">
                  <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-full sm:rounded-none">
                    <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 112px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1 sm:p-5">
                    <p className="text-xl font-black leading-none text-accent sm:text-2xl">{s.n}</p>
                    <h3 className="mt-1.5 font-bold text-primary sm:mt-2">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:mt-2">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="after-heading" className="bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="after-heading" eyebrow="AFTER INSPECTION" title="点検のあとも、ワンストップで" lead="修理・LED交換・撤去・作り替えまで、同じ窓口でそのまま進められます。" />
            <ul className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
              {AFTER.map((o) => (
                <li key={o.title} className="flex">
                  <PhotoCard image={o.img} title={o.title} href={o.href} linkLabel={o.label} sizes="(min-width: 768px) 33vw, 100vw" className="w-full">
                    {o.desc}
                  </PhotoCard>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqSection items={FAQS} lead="看板点検についてよく寄せられる質問にお答えします" />

        <PageCta
          title="看板の写真を1枚、送ってください。"
          subtitle="点検が必要かどうかの判断は無料です。設置から5年以上、強風後に音がする、一部が点かない。気になることがあれば今日のうちに。"
          formLabel="点検の見積もりを依頼"
          lineLabel="LINEで看板の写真を送る"
          location="inspection"
          st="看板の点検"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

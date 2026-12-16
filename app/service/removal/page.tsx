import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { REMOVAL_FEES } from "@/data/service-fees"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guidePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { BeforeAfter, PhotoCard } from "@/components/site/photo-card"

const HERO_IMG = "/images/sign-types/channel-letter/install-highwork.jpg"
const ST = "/images/sign-types"

export const metadata: Metadata = pageMetadata({
  title: "看板の撤去は全国対応｜撤去費33,000円〜・処分・原状回復・電気工事までワンストップ｜店舗看板ナビ",
  description:
    "看板の撤去・処分を47都道府県で承ります。壁面看板・突き出し看板・電飾看板・自立看板の撤去費は33,000円〜（税込）、産業廃棄物としての処分、配線の絶縁処理、ビス穴の補修まで一式で対応。閉店・移転・テナント退去の原状回復、リニューアルに伴う撤去と新設の同時施工もお任せください。写真を送るだけで概算をご案内。",
  path: ROUTES.removal,
  image: HERO_IMG,
  imageAlt: "高所作業車で壁面の看板を取り外す作業",
})

const CASES = [
  { img: visual("removal-case-closing"), title: "閉店・移転で看板を外したい", desc: "テナントの退去日までに撤去と壁の補修を完了。管理会社への報告用に撤去前後の写真をお渡しします。" },
  { img: visual("removal-case-restore"), title: "テナント退去の原状回復", desc: "「看板は借主が撤去」が契約の原則。突き出し看板のブラケットや配線まで撤去し、ビス穴を埋めて引き渡せる状態に。" },
  { img: visual("removal-case-renewal"), title: "リニューアルで新しい看板に替えたい", desc: "撤去と新設を同じ日に施工すれば、高所作業車も職人の出張も1回分。看板のない期間もありません。" },
  { img: visual("removal-case-danger"), title: "古い看板が危険・使っていない", desc: "サビ・ぐらつき・面板の割れがある看板は落下事故の原因。使っていない看板は早めの撤去が安全で、維持費もかかりません。" },
]

const FEE_BY_TYPE = [
  { name: "プレート看板・壁面看板（小〜中型）", fee: "33,000円〜", note: "職人1名・低所。ビス穴の補修は別途" },
  { name: "カルプ文字・切文字・チャンネル文字", fee: "33,000円〜", note: "文字数・高さによる。LEDは配線の絶縁処理込み" },
  { name: "突き出し看板（2階以下）", fee: "38,500円〜", note: "ブラケット・アンカーの撤去込み" },
  { name: "突き出し看板・電飾看板（高所）", fee: "71,500円〜", note: "高所作業車33,000円〜を含む。道路使用許可が必要な場合あり" },
  { name: "壁面の大型電飾看板・パラペット看板", fee: "110,000円〜", note: "職人2名＋高所作業車。電気工事含む" },
  { name: "自立看板・ポールサイン", fee: "88,000円〜", note: "基礎のはつり・埋め戻しが必要な場合は別途。大型はクレーン手配" },
]

const INCLUDED = [
  "撤去前後の写真報告（管理会社・大家さんへの提出に使えます）",
  "取付金具・アンカー・ブラケットの撤去",
  "電飾看板の配線撤去と絶縁処理（電気工事士が対応）",
  "撤去した看板の産業廃棄物としての適正処分",
  "養生・清掃",
]

const FLOW = [
  { n: "01", title: "写真と住所を送る", desc: "看板の全体と取付部、設置場所の写真。退去日やリニューアルの希望日があればあわせて。", img: { src: "/images/photo-guide/storefront-wide.jpg", alt: "看板の全体が写るように正面から撮った店舗の写真" } },
  { n: "02", title: "撤去費・処分費のお見積もり", desc: "翌営業日までに概算をご案内。高所作業車・電気工事・補修の要否もこの時点で確定します。", img: { src: `${ST}/plate-sign/flow/flow-02-estimate.jpg`, alt: "ノートパソコンで撤去費・処分費の見積書を確認する様子" } },
  { n: "03", title: "日程の調整", desc: "退去日・定休日・早朝など、ご都合に合わせて調整。道路使用許可が必要な場合は当社で申請します。", img: { src: `${ST}/storefront-banner/flow-check.jpg`, alt: "店舗の前で作業内容と段取りを確認するスタッフと店主" } },
  { n: "04", title: "撤去・処分・補修", desc: "地域の協力職人が伺い、撤去から配線処理、ビス穴の補修、清掃まで。多くは半日で完了します。", img: visual("inspect-after-removal") },
  { n: "05", title: "完了報告", desc: "撤去後の写真をお送りします。新しい看板を付ける場合は、撤去と同日に施工することもできます。", img: { src: `${ST}/window-sign/flow-consult.jpg`, alt: "タブレットで撤去後の写真報告を確認する店舗スタッフ" } },
]

const GALLERY = [
  { src: `${ST}/channel-letter/install-highwork.jpg`, alt: "高所作業車で壁面看板を取り外す様子", tag: "高所作業車" },
  { src: `${ST}/projecting-sign/install-scaffold.jpg`, alt: "足場を組んで突き出し看板を外す様子", tag: "突き出し看板" },
  { src: `${ST}/channel-letter/install-crane.jpg`, alt: "クレーンで大型看板を吊り降ろす様子", tag: "クレーン作業" },
  { src: `${ST}/freestanding-sign/const-excavator.jpg`, alt: "自立看板の基礎を重機で撤去する様子", tag: "基礎の撤去" },
]

const FAQS: FaqItem[] = [
  {
    id: "price",
    question: "看板の撤去費用はいくらかかりますか？",
    answer:
      "壁面のプレート看板や立体文字なら職人1名で33,000円〜、2階以上の突き出し看板や電飾看板は高所作業車（33,000〜66,000円）が加わって71,500円〜が目安です。処分費はサイズと素材で5,500円〜。写真をお送りいただければ、補修や電気工事の要否を含めて事前に確定します。",
  },
  {
    id: "wall",
    question: "撤去した跡の壁はどうなりますか？",
    answer:
      "ビス穴・アンカー穴はコーキングやパテで埋め、目立つ場合は部分塗装（11,000円〜）で仕上げます。看板の裏側だけ壁の色が違う「日焼け跡」は塗装範囲を広げる必要があり、別途お見積もりします。管理会社の原状回復基準に合わせて対応します。",
  },
  {
    id: "same-day",
    question: "新しい看板の取り付けと同時に撤去できますか？",
    answer:
      "はい。撤去と新設を同じ日に施工すれば、高所作業車や職人の出張費が1回分で済み、看板のない期間もなくなります。新しい看板の製作から一式でご依頼いただくのが最も経済的です。",
  },
  {
    id: "electric",
    question: "電飾看板の撤去で電気工事は必要ですか？",
    answer:
      "必要です。看板への配線を電源側で切り離し、絶縁処理をしないと漏電や感電の危険があります。電気工事士の資格を持つ職人が対応しますので、ブレーカーの位置をお知らせください。",
  },
  {
    id: "other",
    question: "他社で作った看板、製作元がわからない看板でも撤去できますか？",
    answer:
      "問題ありません。どの業者が作ったかわからなくても、現物の写真から構造を判断して撤去します。古い看板で図面がない場合も大丈夫です。",
  },
  {
    id: "self",
    question: "自分で撤去できる看板はありますか？",
    answer:
      "スタンド看板・のぼり・両面テープで貼った小型プレートはご自身で外せます。壁にビスやアンカーで固定された看板、2階以上の看板、電飾看板は落下・感電の危険があるため業者にご依頼ください。",
  },
  {
    id: "area",
    question: "地方の店舗でも対応してもらえますか？",
    answer:
      "47都道府県すべてに対応しています。名古屋・東京・千葉・大阪・福岡・札幌の拠点と、グループ全国50拠点以上のネットワーク、各地域の協力職人が伺います。離島・山間部は交通費が別途かかる場合があります。",
  },
]

export default function RemovalPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: "看板の撤去・処分サービス（全国対応）",
          description: metadata.description ?? "",
          path: ROUTES.removal,
          image: HERO_IMG,
        })}
      />
      <main>
        <PageHero
          eyebrow="SIGN REMOVAL"
          title={"看板の撤去、全国どこでも。\n処分・配線処理・壁の補修までワンストップ。"}
          lead="閉店・移転・テナント退去の原状回復、リニューアルに伴う撤去。壁面看板からLED電飾看板、高所の突き出し看板、基礎のある自立看板まで、撤去・処分・電気工事・補修を一式で承ります。写真を送るだけで、翌営業日までに撤去費の概算をご案内します。"
          breadcrumbs={[{ label: "看板撤去" }]}
          image={{ src: HERO_IMG, alt: "高所作業車で壁面の看板を取り外す作業" }}
          badges={["全国47都道府県対応", "処分・補修まで一式", "撤去＋新設の同日施工OK"]}
          facts={[
            { label: "撤去費", value: "33,000円〜（税込）" },
            { label: "対応エリア", value: "全国47都道府県" },
            { label: "処分", value: "産業廃棄物として適正処理" },
          ]}
          primary={{ label: "撤去の見積もりを依頼", href: contactHref({ st: "看板の撤去" }) }}
          lineLabel="LINEで看板の写真を送る"
          location="removal"
        />

        <section aria-labelledby="cases-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="cases-heading" eyebrow="CASES" title="こんなときに、ご相談ください" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
              {CASES.map((c, i) => (
                <PhotoCard key={c.title} image={c.img} title={c.title} badge={`CASE ${String(i + 1).padStart(2, "0")}`}>
                  {c.desc}
                </PhotoCard>
              ))}
            </div>
          </div>
        </section>

        <section id="fees" aria-labelledby="fees-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="fees-heading" eyebrow="REMOVAL FEES" title="撤去費用の目安" lead="税込の目安です。写真をお送りいただければ、高所作業車・電気工事・補修の要否を含めて事前に確定します。" />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
              {REMOVAL_FEES.map((f) => (
                <div key={f.label} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                  <p className="text-xs font-bold text-muted-foreground">{f.label}</p>
                  <p className="mt-1 text-xl font-black text-primary">{f.value}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-14 text-center text-xl font-black text-primary md:text-2xl">看板の種類別・撤去費の目安</h3>
            <div className="mt-6 overflow-x-auto rounded-2xl bg-card ring-1 ring-border">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-5 py-4 font-bold">看板の種類</th>
                    <th className="px-5 py-4 font-bold">撤去費（税込・処分費別）</th>
                    <th className="px-5 py-4 font-bold">内容・備考</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_BY_TYPE.map((r) => (
                    <tr key={r.name} className="border-b border-border last:border-0">
                      <td className="px-5 py-4 font-bold text-primary">{r.name}</td>
                      <td className="px-5 py-4 font-black text-primary">{r.fee}</td>
                      <td className="px-5 py-4 text-muted-foreground">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              ※複数の看板を同時に撤去すると、作業費は1回分にまとまります。※費用の内訳と安くするコツは
              <Link href={guidePath("sign-removal-cost")} className="mx-1 font-bold text-primary underline decoration-accent underline-offset-4">
                看板撤去の費用相場
              </Link>
              の記事で解説しています。
            </p>
          </div>
        </section>

        <PhotoCtaBand
          title="看板の写真を送るだけで、撤去費・処分費の概算をお出しします"
          subtitle="全体と取付部のアップ、設置場所の写真をお送りください。退去日が決まっている場合はお早めに。"
          location="removal"
          st="看板の撤去"
        />

        <section aria-labelledby="included-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div>
                <p className="text-sm font-bold tracking-widest text-accent">INCLUDED</p>
                <h2 id="included-heading" className="mt-3 text-2xl font-black text-primary md:text-3xl">撤去作業に含まれるもの</h2>
                <ul className="mt-6 space-y-3">
                  {INCLUDED.map((i) => (
                    <li key={i} className="flex items-start gap-3 rounded-2xl bg-card p-4 ring-1 ring-border">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="text-sm font-bold text-primary">{i}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl bg-secondary p-5">
                  <p className="text-sm font-bold text-primary">処分について</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    撤去した看板はアルミ・鉄・アクリル・LEDなどに分別し、産業廃棄物として適正に処理します。マニフェスト（処分証明）が必要な場合はお申し付けください。
                  </p>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {GALLERY.map((g) => (
                  <li key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
                    <span className="absolute left-2 top-2 rounded-full bg-primary/85 px-2.5 py-1 text-[11px] font-bold text-primary-foreground">{g.tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="flow-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="flow-heading" eyebrow="FLOW" title="撤去までの流れ" lead="ご相談から撤去完了まで、通常1〜2週間。退去日が迫っている場合はご相談ください。" />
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

        <section aria-labelledby="renewal-heading" className="bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-sm font-bold tracking-widest text-accent">RENEWAL</p>
                <h2 id="renewal-heading" className="mt-3 text-2xl font-black text-primary md:text-3xl">撤去と新しい看板の取り付けを、同じ日に。</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  古い看板を外して新しい看板を付けるなら、同日施工が最も経済的です。高所作業車と職人の出張が1回分で済み、看板がない日もありません。古い電飾看板をLED仕様のプレート看板やチャンネル文字に替えると、電気代も下がります。
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={ROUTES.signTypes} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30">
                    新しい看板の種類と価格を見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href={ROUTES.repair} className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-bold text-primary ring-1 ring-border">
                    修理・LED交換で延命する
                  </Link>
                </div>
              </div>
              <div>
                <BeforeAfter before={visual("removal-renewal-before")} after={visual("removal-renewal-after")} beforeLabel="看板なし" afterLabel="看板を新設" />
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">同じ建物でも、看板と照明があるだけで「何の店か」「営業中か」が伝わり、通る人が足を止めます。</p>
              </div>
            </div>
          </div>
        </section>

        <FaqSection items={FAQS} lead="看板撤去についてよく寄せられる質問にお答えします" />

        <PageCta
          title="撤去費の概算、写真を送るだけでお出しします。"
          subtitle="看板の全体と取付部の写真、設置住所、ご希望の時期をお送りください。翌営業日までに撤去費・処分費・補修費をまとめてご案内します。"
          formLabel="撤去の見積もりを依頼"
          lineLabel="LINEで看板の写真を送る"
          location="removal"
          st="看板の撤去"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

import type { Metadata } from "next"
import Image from "next/image"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Band, CheckLines, FeeLines, InlineLink, MoreLink, TypeFeeLines } from "@/components/service/blocks"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { REMOVAL_FEES } from "@/data/service-fees"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guidePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { BeforeAfter } from "@/components/site/before-after"
import { Jp } from "@/components/site/jp"
import { FlowSteps } from "@/components/site/flow-steps"
import { withCommonFaqs } from "@/data/common-faqs"

const HERO = visual("hero-removal")
const HERO_IMG = HERO.src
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
  { img: visual("removal-case-danger"), title: "古い看板が危険・使っていない", desc: "サビ・ぐらつき・表の面の割れがある看板は落下事故の原因。使っていない看板は早めの撤去が安全で、維持費もかかりません。" },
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
          title={"看板の撤去、全国どこでも。\n処分から壁の補修まで一式。"}
          lead="閉店・移転・原状回復・リニューアルに伴う看板の撤去を、処分・電気工事・壁の補修まで一式で承ります。写真を送るだけで概算をご案内します。"
          intro="閉店・移転・テナント退去の原状回復、リニューアルに伴う撤去。壁面看板からLED電飾看板、高所の突き出し看板、基礎のある自立看板まで、撤去・処分・電気工事・補修を一式で承ります。写真を送るだけで、翌営業日までに撤去費の概算をご案内します。"
          breadcrumbs={[{ label: "看板撤去" }]}
          image={HERO}
          badges={["全国47都道府県対応", "処分・補修まで一式", "撤去＋新設の同日施工OK"]}
          facts={[
            { label: "撤去費（税込）", value: "33,000円〜" },
            { label: "対応エリア", value: "全国47都道府県" },
            { label: "概算のご案内", value: "写真を送って翌営業日まで" },
          ]}
          primary={{ label: "撤去の見積もりを依頼", href: contactHref({ st: "看板の撤去" }) }}
          lineLabel="LINEで看板の写真を送る"
          location="removal"
        />

        <Band labelledBy="cases-heading">
          <SectionHeading id="cases-heading" title="こんなときに、ご相談ください" lead="他社が付けた看板でも、どこが作ったかわからない看板でも大丈夫です。" />
          <PhotoColumns cols={2} className="mt-8 md:mt-10" items={CASES.map((c) => ({ id: c.title, title: c.title, text: c.desc, image: c.img }))} />
        </Band>

        <Band id="fees" labelledBy="fees-heading" tone="tint">
          <SectionHeading id="fees-heading" title="看板を外すのに、いくらかかる？" lead="税込の目安です。写真を送っていただければ、作業車や電気工事、壁の補修が必要かどうかも含めて、先に金額をお伝えします。" />
          <TypeFeeLines rows={FEE_BY_TYPE} className="mt-8 md:mt-10" />
          <p className="mt-4 text-[15px] leading-[1.8] text-foreground">
            処分費は別です。何枚かを同じ日に外すと、作業費は1回分で済みます。くわしくは
            <InlineLink href={guidePath("sign-removal-cost")}>看板撤去の費用相場</InlineLink>
            で説明しています。
          </p>
          <div className="mt-12 md:mt-16">
            <SplitSection id="fee-detail-heading" title="撤去費用の内訳" lead="見積書には、かかるものを最初にすべて書きます。" sticky={false}>
              <FeeLines rows={REMOVAL_FEES} />
            </SplitSection>
          </div>
        </Band>

        <PhotoCtaBand
          title="看板の写真を送るだけで、撤去費・処分費の概算をお出しします"
          subtitle="全体と取付部のアップ、設置場所の写真をお送りください。退去日が決まっている場合はお早めに。"
          location="removal"
          st="看板の撤去"
        />

        <Band labelledBy="included-heading">
          <div className="grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <h2 id="included-heading" className="text-[1.625rem] font-black leading-[1.4] text-primary md:text-[2rem]">
                <Jp>外したあとの片付けまで、全部やります</Jp>
              </h2>
              <CheckLines items={INCLUDED} className="mt-6" />
              <div className="mt-7 border-l-4 border-accent pl-5">
                <h3 className="text-lg font-black text-primary">外した看板はどうなる？</h3>
                <p className="mt-1.5 text-base leading-[1.85] text-foreground">
                  アルミ・鉄・アクリル・LEDなどに分けて、産業廃棄物として正しく処理します。処分の証明書（マニフェスト）が必要なときは、お申し付けください。
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-6">
              {GALLERY.map((g) => (
                <li key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, 46vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </Band>

        <Band labelledBy="flow-heading" tone="tint">
          <SectionHeading id="flow-heading" title="看板を外すまでの流れ" lead="ご相談から撤去まで、ふつう1〜2週間です。退去の日が迫っているときは、先に日付を教えてください。" />
          <FlowSteps steps={FLOW} className="mt-8 md:mt-10" />
          <p className="mt-6 text-base leading-[1.85] text-foreground">
            置いてあるだけの看板や、両面テープで貼った小さな板は、ご自分でも外せます。見分け方と外し方は
            <InlineLink href={guidePath("sign-removal-flow")}>看板撤去のやり方</InlineLink>
            で写真つきで説明しています。
          </p>
        </Band>

        <Band labelledBy="renewal-heading">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <h2 id="renewal-heading" className="text-[1.625rem] font-black leading-[1.4] text-primary md:text-[2rem]">
                <Jp>外す日に、新しい看板も付けられます</Jp>
              </h2>
              <p className="mt-4 text-base leading-[1.9] text-foreground md:text-[17px]">
                古い看板を外して新しい看板を付けるなら、同じ日にまとめるのがいちばん安く済みます。作業車も職人の出張も1回分で、看板のない日もありません。古い光る看板をLEDに替えると、電気代も下がります。
              </p>
              <div className="mt-6 flex flex-col gap-x-7 gap-y-1 sm:flex-row sm:flex-wrap">
                <MoreLink href={ROUTES.signTypes}>新しい看板の種類と価格を見る</MoreLink>
                <MoreLink href={ROUTES.repair}>直して使い続ける</MoreLink>
              </div>
            </div>
            <div className="lg:col-span-6">
              <BeforeAfter before={visual("removal-renewal-before")} after={visual("removal-renewal-after")} beforeLabel="看板なし" afterLabel="看板あり" />
            </div>
          </div>
        </Band>

        <FaqSection items={withCommonFaqs(FAQS, ["measure", "payment", "estimate-only"])} title="看板の撤去、よくあるご質問" location="removal-faq" className="bg-secondary" />

        <PageCta
          title="撤去費の概算、写真を送るだけでお出しします。"
          subtitle="看板の全体と取付部の写真、設置住所、ご希望の時期をお送りください。翌営業日までに撤去費・処分費・補修費をまとめてご案内します。"
          location="removal"
          st="看板の撤去"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import Link from "@/components/site/link"
import { SiteHeader } from "@/components/site/site-header"
import { PageHero } from "@/components/site/page-hero"
import { HeroCollage } from "@/components/site/hero-collage"
import { ROUTES } from "@/lib/routes"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { SignTypesExplorer } from "@/components/sign-type-lp/sign-types-explorer"
import { SITE_CONTACT } from "@/data/site-contact"
import { SectionHeading } from "@/components/site/section-heading"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { EcBand } from "@/components/site/ec-band"
import { Jp } from "@/components/site/jp"
import { Band } from "@/components/service/blocks"
import { SignMap } from "@/components/explain/sign-map"
import { SignDresserSection } from "@/components/explain/sign-dresser-section"
import { getPriceRow } from "@/data/price-guide"
import { SIGN_FACTS } from "@/data/sign-facts"
import { signTypes } from "@/data/signTypes"
import { withCommonFaqs } from "@/data/common-faqs"

const FAQS: FaqItem[] = [
  {
    id: "choose",
    question: "看板の種類が多くて選べません。どう選べばいい？",
    answer:
      "まず設置場所と予算から絞るのがおすすめです。お店の正面ならプレート看板・アクリル看板・立体文字、表札・銘板ならプレートやアクリル、案内・誘導ならスタンド看板や自立看板、販促・期間限定なら店頭幕・のぼり旗が向いています。このページの用途・価格帯フィルターで候補を絞り込んだうえで、各看板の詳細ページもご覧ください。",
  },
  {
    id: "cheapest",
    question: "一番安く作れる看板は？",
    answer:
      "店頭幕・オリジナルのぼり旗・スタンド看板など、1〜5万円台から製作できる看板があります。用途は販促や期間限定の告知向きで、短納期・低コストが魅力です。長く使うお店の正面の看板には、プレート看板（製作7,480円〜、取り付けまで約4.6万円〜）がよく選ばれています。",
  },
  {
    id: "premium",
    question: "高級感を出したい場合は？",
    answer:
      "ステンレス切文字・チャンネル文字・アクリル看板が候補です。金属の質感を活かすならステンレス切文字、夜の見えやすさを重視するならLED内蔵のチャンネル文字、透明感と上品さならアクリル看板が向いています。",
  },
  {
    id: "letters",
    question: "立体的な文字看板の違いは？",
    answer:
      "カルプ文字は発泡材を切り出した軽量な立体文字で、コスパ良く存在感を出せます。ステンレス切文字は金属の高級感が特徴で、ブランド店舗やオフィス向きです。チャンネル文字は内蔵LEDで発光し、夜に営業する飲食店などで、よく目立ちます。",
  },
  {
    id: "price",
    question: "価格はどうやって分かる？",
    answer:
      "各看板のページにある価格シミュレーターで、サイズや仕様を選ぶだけで概算がわかります（プレート看板・アクリル看板・カルプ文字・ステンレス切文字・チャンネル文字・突き出し看板・スタンド看板・店頭幕・ウィンドウサイン・のぼり旗・自立看板の全11種に対応）。正式なお見積もりは、設置場所の写真を送っていただければ翌営業日までにご案内します。",
  },
  {
    id: "order",
    question: "製作だけ・施工込みどちらも頼める？",
    answer:
      "どちらも対応しています。製作のみのご依頼、全国への施工込みのご依頼、どちらもお選びいただけます。お問い合わせフォームでは「製作のみ」「施工込み」を種別としてお選びいただけます。",
  },
]

export const metadata: Metadata = pageMetadata({
  title: "看板の種類一覧｜店舗看板12種を用途・価格で比較｜店舗看板ナビ",
  description:
    "プレート看板・アクリル看板・カルプ文字・ステンレス切文字・チャンネル文字・突き出し看板・スタンド看板・店頭幕・ウィンドウサイン・のぼり旗・自立看板・電飾看板。店舗看板12種の特徴と価格目安を用途・価格帯で比較。各ページの価格シミュレーターで概算がすぐわかります。製作のみOK・全国施工対応。",
  path: "/sign-types",
})

export default function SignTypesHubPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        {/* ① ヒーロー */}
        <PageHero
          title={"店舗看板の種類一覧。\n12種類を用途と価格で比較。"}
          lead="プレート看板・アクリル看板・カルプ文字・店頭幕など、代表的な12種類を用途と価格帯で比べられます。はじめての方でも、設置場所と予算から絞り込めます。"
          intro={[
            "店舗看板にはプレート看板・アクリル看板・カルプ文字・チャンネル文字・店頭幕など、用途や予算に応じて選べる種類があります。このページでは代表的な12種類を用途・価格帯で比較できる看板種類一覧としてまとめ、店舗看板の比較検討に役立つ情報を掲載しています。",
            "初めて看板を検討する方でも、使いみち（お店の正面・表札・案内・販促）や予算から絞り込めるよう整理しました。プレート看板・アクリル看板・カルプ文字の各詳細ページでは価格シミュレーションで概算も確認できます。店頭幕・スタンド看板・のぼり旗など、目的に合った看板を見つける起点としてご活用ください。",
          ]}
          breadcrumbs={[{ label: "看板の種類" }]}
          media={
            <HeroCollage
              main={{ src: "/images/sign-types/plate-sign.jpg", alt: "店舗の壁面に取り付けたプレート看板の例", label: "プレート看板" }}
              subs={[
                { src: "/images/sign-types/karup-letter.jpg", alt: "壁面に取り付けたカルプ文字（立体文字）の例", label: "カルプ文字" },
                { src: "/images/sign-types/projecting-sign.jpg", alt: "通りに張り出した突き出し看板の例", label: "突き出し看板" },
              ]}
            />
          }
          primary={{ label: "無料で見積もり・相談する", href: SITE_CONTACT.contactPath }}
          tertiary={[
            { label: "30秒で看板診断", href: ROUTES.diagnosis },
            { label: "料金の目安を見る", href: ROUTES.price },
          ]}
          location="sign-types"
        />

        {/* 付ける場所から */}
        <Band id="place" labelledBy="place-heading">
          <SectionHeading id="place-heading" title="まず、お店のどこに付けますか？" lead="看板の種類は、付ける場所でほとんど決まります。よく使うのは、この4か所です。1つだけでも、組み合わせても大丈夫です。" />
          <SignMap className="mt-8 md:mt-10" />
        </Band>

        {/* 一覧と絞り込み */}
        <Band id="list" labelledBy="sign-types-explore-heading" tone="tint">
          <SectionHeading id="sign-types-explore-heading" title="12種類の看板を、写真と金額で選ぶ" lead="使いみちと予算を押すと、合うものだけに絞れます。" />
          <div className="mt-7 md:mt-9">
            <SignTypesExplorer />
          </div>
        </Band>

        <SignDresserSection title="同じお店に付けると、こう変わります" lead="看板の名前を押すと、付けかわります。昼と夜の見え方のちがいも、くらべてみてください。" location="sign-types" />

        {/* くらべる */}
        <Band id="compare" labelledBy="sign-types-guide-heading" tone="tint">
          <SectionHeading
            id="sign-types-guide-heading"
            title="夜の見え方と、付けやすさでくらべる"
            lead="看板選びで大事なのは、付ける場所・予算・もちの良さ・見えやすさの4つです。場所で候補をしぼったら、夜も開けているか、自分で付けたいか、借りている建物かで決めると早く決まります。"
          />
          <div className="mt-7 overflow-hidden rounded-3xl bg-card ring-1 ring-border md:mt-9">
            <div aria-hidden="true" className="hidden gap-x-6 bg-primary px-7 py-4 text-base font-bold text-primary-foreground lg:grid lg:grid-cols-[12rem_repeat(4,minmax(0,1fr))]">
              <span>看板</span>
              <span>夜は？</span>
              <span>付け方</span>
              <span>借りているお店</span>
              <span>届くまで</span>
            </div>
            <ul className="divide-y divide-border">
              {SIGN_FACTS.map((f) => {
                const t = signTypes.find((x) => x.slug === f.slug)
                if (!t) return null
                const cells = [
                  { label: "夜は？", value: f.night },
                  { label: "付け方", value: f.diy },
                  { label: "借りているお店", value: f.rental },
                  { label: "届くまで", value: getPriceRow(f.slug)?.leadTime ?? "" },
                ]
                return (
                  <li key={f.slug} className="grid gap-x-6 gap-y-3 px-5 py-5 lg:grid-cols-[12rem_repeat(4,minmax(0,1fr))] lg:items-center lg:px-7">
                    <Link href={t.href} className="text-lg font-black leading-snug text-primary underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent">
                      <Jp>{t.name}</Jp>
                    </Link>
                    <dl className="grid gap-1.5 sm:grid-cols-2 sm:gap-x-6 lg:contents">
                      {cells.map((c) => (
                        <div key={c.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] lg:block">
                          <dt className="text-[15px] font-bold leading-[1.75] text-primary lg:sr-only">{c.label}</dt>
                          <dd className="text-base leading-[1.65] text-foreground">
                            <Jp>{c.value}</Jp>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                )
              })}
            </ul>
          </div>
        </Band>

        <FaqSection items={withCommonFaqs(FAQS, ["small", "design", "rental", "payment"])} title="看板の種類、よくあるご質問" location="sign-types-faq" />

        <EcBand location="sign-types" />

        {/* ⑤ 最終CTA */}
        <ContactChannels
          title="どの看板が合うか、プロに相談しませんか？"
          subtitle="看板の種類選び・サイズ・価格まで、専門スタッフがまとめてご相談に応じます。お店の写真を1枚送っていただくだけでも大丈夫です。"
          location="sign-types"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

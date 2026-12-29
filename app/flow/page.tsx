import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { LpRelatedGuides } from "@/components/guide/lp-related-guides"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { Band, CheckLines, MoreLink } from "@/components/service/blocks"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, signTypePath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"
import { withCommonFaqs } from "@/data/common-faqs"

export const metadata: Metadata = pageMetadata({
  title: "ご依頼の流れ｜相談から製作・施工まで6ステップ・納期の目安・お支払い方法｜店舗看板ナビ",
  description:
    "店舗看板ナビのご依頼の流れ。写真でのご相談→翌営業日までにご提案・お見積もり→合成イメージでデザイン確認→ご注文・お支払い→製作→お届け／全国施工の6ステップ。看板の種類別の納期目安、準備いただくもの、お支払い方法・キャンセル規定もご案内。",
  path: ROUTES.flow,
})

const STEPS = [
  {
    n: "01",
    title: "ご相談（写真と一言でOK）",
    time: "所要 3分",
    desc: "設置場所の写真と、作りたい看板のイメージ（種類・文言・予算感）をLINEかフォームでお送りください。何を作ればいいかわからない段階でも大丈夫です。",
    points: ["LINE・フォームは24時間受付", "サイズ未計測でもOK", "各看板ページの概算シミュレーションの結果もそのまま送れます"],
    img: "/images/sign-types/plate-sign/preparation/scene-03-design-memo.jpg",
    alt: "参考にしたい看板の写真と、作りたい看板のイメージを書いたメモ",
  },
  {
    n: "02",
    title: "ご提案・お見積もり",
    time: "翌営業日まで",
    desc: "写真をもとに、おすすめの看板の種類・サイズ・取付方法と、製作費・施工費の概算をご案内します。高所作業車や申請の要否もこの段階でお伝えします。",
    points: ["製作のみ／施工込みの両方の金額", "追加費用の有無を事前に明示", "ご質問・仕様変更は何度でも無料"],
    img: "/images/sign-types/plate-sign/flow/flow-02-estimate.jpg",
    alt: "ノートパソコンで看板の提案と見積書を確認する様子",
  },
  {
    n: "03",
    title: "デザイン制作・ご確認",
    time: "初回案 2〜3営業日",
    desc: "文言・ロゴ・ご希望のテイストをもとにデザイン案を作成。設置場所の写真に看板を合成した完成イメージでご確認いただき、修正を重ねて仕上げます。",
    points: ["デザイン費 3,000円〜（入稿データありなら不要）", "合成イメージで仕上がりを確認", "ご納得いただくまで修正"],
    img: "/images/sign-types/plate-sign/flow/flow-04-design.jpg",
    alt: "デザイナーがモニターで看板のデザイン案を作成する様子",
  },
  {
    n: "04",
    title: "ご注文・お支払い",
    time: "デザイン確定後",
    desc: "デザインと金額にご納得いただけたら正式なご注文です。お支払いは銀行振込・クレジットカードに対応。法人様の請求書払いもご相談ください。",
    points: ["銀行振込・クレジットカード", "法人様は請求書払いの相談OK", "ご注文後に製作を開始します"],
    img: "/images/sign-types/plate-sign/flow/flow-03-payment.jpg",
    alt: "スマートフォンで注文と支払いを完了した画面",
  },
  {
    n: "05",
    title: "製作",
    time: "5営業日〜5週間（種類による）",
    desc: "看板の種類に応じて製作します。製作中の進捗や、仕上がりの写真をお送りすることも可能です。",
    points: ["幕・のぼり・プレート看板：5〜10営業日", "立体文字・アクリル：10〜14営業日", "チャンネル文字・自立看板：3〜6週間"],
    img: "/images/sign-types/plate-sign/flow/flow-05-production.jpg",
    alt: "工場のUVプリンターで看板を製作する様子",
  },
  {
    n: "06",
    title: "お届け／施工",
    time: "製作完了後",
    desc: "製作のみの場合は取付金具・説明書を同梱して全国へ発送。施工込みの場合は地域の協力職人が伺い、取り付け後に完了写真をお送りします。",
    points: ["送料 全国一律1,870円〜", "施工は47都道府県対応", "施工後の不具合は無償で手直し"],
    img: "/images/sign-types/plate-sign/flow/flow-06-installation.jpg",
    alt: "取り付けが完了した店舗の看板を見上げて確認する職人",
  },
]

const LEAD_TIMES = [
  { slug: "original-nobori", name: "オリジナルのぼり旗", lead: "5〜7営業日", install: "工事はいりません" },
  { slug: "storefront-banner", name: "店頭幕・日よけ幕", lead: "最短5営業日", install: "製作後 1〜2週間で施工" },
  { slug: "stand-sign", name: "スタンド看板", lead: "既製品 最短当日／印刷した板つき 5〜7営業日", install: "工事はいりません" },
  { slug: "window-sign", name: "ウィンドウサイン", lead: "3〜7営業日", install: "製作後 1〜2週間で施工" },
  { slug: "plate-sign", name: "プレート看板", lead: "7〜10営業日", install: "製作後 1〜2週間で施工" },
  { slug: "acrylic-sign", name: "アクリル看板", lead: "10〜14営業日", install: "製作後 1〜2週間で施工" },
  { slug: "karup-letter", name: "カルプ文字", lead: "10〜14営業日", install: "製作後 1〜2週間で施工" },
  { slug: "stainless-letter", name: "ステンレス切文字", lead: "2〜3週間", install: "製作後 1〜2週間で施工" },
  { slug: "projecting-sign", name: "突き出し看板", lead: "5〜10営業日", install: "製作後 1〜2週間で施工" },
  { slug: "led-sign", name: "電飾看板", lead: "3〜4週間", install: "製作後 1〜2週間で施工（電源の工事が必要）" },
  { slug: "channel-letter", name: "チャンネル文字", lead: "3〜5週間", install: "製作後 1〜2週間で施工" },
  { slug: "freestanding-sign", name: "自立看板", lead: "3〜6週間（申請がある場合 +2〜4週間）", install: "基礎工事・建て込み 2〜3日" },
]

const PREPARE = [
  { title: "設置場所の写真", desc: "正面全体・設置面のアップ・通りの様子の3枚。スマホでOK。", must: true },
  { title: "載せたい文言", desc: "店名・業種・営業時間・電話番号など。決まっていなければご提案します。", must: true },
  { title: "ロゴ・デザインデータ", desc: "AI・PDF・PNGなど。なければデザイン制作（3,000円〜）で対応。", must: false },
  { title: "おおよそのサイズ", desc: "測れなければ写真から推定します。", must: false },
  { title: "予算感・希望納期", desc: "「5万円以内」「3月オープン」など。プランと納期を合わせます。", must: false },
]

const FAQS: FaqItem[] = [
  {
    id: "total-time",
    question: "相談から設置まで、全部でどのくらいかかりますか？",
    answer:
      "プレート看板や店頭幕なら、ご相談から2〜3週間で設置まで完了するケースが多いです。チャンネル文字や自立看板は製作に3〜6週間かかるため、オープンの2〜3ヶ月前のご相談をおすすめします。お急ぎの場合は、間に合う看板の種類をご提案します。",
  },
  {
    id: "payment",
    question: "支払い方法は何がありますか？",
    answer:
      "銀行振込・クレジットカードに対応しています。法人様で請求書払いをご希望の場合もご相談ください。詳細はお見積もり時にご案内します。",
  },
  {
    id: "cancel",
    question: "注文後にキャンセルはできますか？",
    answer:
      "製作開始前であればキャンセル可能です。デザイン制作着手後はデザイン費用が発生する場合があります。オーダー品のため、製作開始後はキャンセル不可となりますのでご了承ください。",
  },
  {
    id: "design-change",
    question: "デザインの修正は何回までできますか？",
    answer:
      "ご納得いただくまで修正に対応します。文言の変更や色味の調整は回数制限を設けていません。ただし、途中で看板の種類やサイズが大きく変わる場合は、お見積もりを出し直すことがあります。",
  },
  {
    id: "estimate-only",
    question: "見積もりだけでも大丈夫ですか？",
    answer:
      "もちろんです。お見積もり・ご提案は無料で、ご注文いただかなくても費用はかかりません。相見積もりの参考にしていただいても構いません。",
  },
  {
    id: "rush",
    question: "急ぎで看板が必要です。",
    answer:
      "のぼり旗・店頭幕・スタンド看板・プレート看板は比較的短納期で対応できます。オープン日をお知らせいただければ、間に合う看板の種類と仕様をご提案します。既製品の看板は当社通販サイトから最短当日発送も可能です。",
  },
]

export default function FlowPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          title={"ご依頼の流れ。\n写真1枚から、6ステップ。"}
          lead="写真を送っていただくところから、お届け・施工まで。完成イメージを確認してから製作に入るので安心です。お見積もり・ご提案は無料。"
          intro="写真を送っていただくところから、お届け・施工まで6ステップ。デザインは設置場所の写真に合成した完成イメージで確認でき、ご納得いただいてから製作に入ります。お見積もり・ご提案は無料です。"
          breadcrumbs={[{ label: "ご依頼の流れ" }]}
          facts={[
            { label: "ご提案・お見積もり", value: "翌営業日まで" },
            { label: "最短の納期", value: "5営業日〜" },
            { label: "お支払い", value: "銀行振込・カード" },
          ]}
          location="flow"
        />

        {/* 6ステップ */}
        <Band labelledBy="steps-heading">
          <SectionHeading id="steps-heading" title="相談から取り付けまで、6つの順番" lead="お金がかかるのは、金額とデザインに納得して、注文していただいてからです。それまでの相談・提案・見積もりは無料です。" />
          <ol className="mt-8 space-y-11 md:mt-10 md:space-y-14">
            {STEPS.map((s, i) => (
              <li key={s.n} className="grid items-start gap-5 md:grid-cols-12 md:gap-10 lg:gap-14">
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted md:col-span-5 md:rounded-3xl">
                  <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1280px) 490px, (min-width: 768px) 40vw, 94vw" className="object-cover" />
                </div>
                <div className="md:col-span-7">
                  <h3 className="flex items-start gap-3 text-[1.375rem] font-black leading-snug text-primary md:text-[1.75rem]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-xl leading-none tracking-normal text-accent-foreground md:h-11 md:w-11 md:text-2xl">{i + 1}</span>
                    <span className="pt-0.5 md:pt-1">
                      <Jp>{s.title}</Jp>
                    </span>
                  </h3>
                  <p className="mt-2 text-base font-bold leading-snug text-accent md:text-lg">{s.time}</p>
                  <p className="mt-2.5 text-base leading-[1.85] text-foreground md:text-[17px]">{s.desc}</p>
                  <CheckLines items={s.points} className="mt-4 !space-y-1.5" />
                </div>
              </li>
            ))}
          </ol>
        </Band>

        <PhotoCtaBand
          title="まずは写真を送るところから。所要時間は3分です"
          subtitle="LINEなら撮った写真をそのまま送れます。翌営業日までにご提案と概算をお返しします。"
          location="flow"
        />

        {/* 準備 */}
        <Band labelledBy="prepare-heading">
          <SplitSection
            id="prepare-heading"
            title="用意するのは、この2つだけ"
            lead="写真と、看板に載せたい言葉。それも決まっていなければ、一緒に考えます。"
            aside={<MoreLink href={ROUTES.photoConsult}>写真の撮り方を見る</MoreLink>}
          >
            <ul className="divide-y divide-border border-y border-border">
              {PREPARE.filter((p) => p.must).map((p) => (
                <li key={p.title} className="py-5">
                  <h3 className="text-xl font-black leading-snug text-primary">{p.title}</h3>
                  <p className="mt-1.5 text-base leading-[1.85] text-foreground">{p.desc}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-9 text-lg font-black text-primary">あると、もっと早く進みます</h3>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {PREPARE.filter((p) => !p.must).map((p) => (
                <li key={p.title} className="grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-[13rem_minmax(0,1fr)]">
                  <p className="text-[17px] font-bold text-primary">{p.title}</p>
                  <p className="text-base leading-[1.8] text-foreground">{p.desc}</p>
                </li>
              ))}
            </ul>
          </SplitSection>
        </Band>

        {/* 納期 */}
        <Band id="lead-time" labelledBy="lead-heading" tone="tint">
          <SectionHeading id="lead-heading" title="看板が届くまで、何日かかる？" lead="デザインが決まってからの日数です。2〜4月と9〜12月は混み合うので、早めにご相談ください。" />
          <ul className="mt-7 divide-y divide-border border-y border-border md:mt-9">
            {LEAD_TIMES.map((r) => (
              <li key={r.slug}>
                <Link href={signTypePath(r.slug)} className="group grid gap-x-8 gap-y-1 py-4 md:grid-cols-[14rem_minmax(0,1fr)_minmax(0,1fr)_1.5rem] md:items-center md:py-5">
                  <span className="text-[17px] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-lg">
                    <Jp>{r.name}</Jp>
                  </span>
                  <span className="text-lg font-black leading-snug text-primary md:text-xl">
                    <Jp>{r.lead}</Jp>
                  </span>
                  <span className="text-[15px] leading-[1.7] text-foreground md:text-base">{r.install}</span>
                  <ArrowRight className="hidden h-6 w-6 text-accent md:block" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Band>

        <FaqSection items={withCommonFaqs(FAQS, ["design", "measure", "rental", "warranty"])} title="ご依頼の、よくあるご質問" location="flow-faq" />
        <LpRelatedGuides slugs={["sign-estimate-guide", "print-data-guide", "how-to-choose-sign-company"]} title="頼む前に読んでおくと、安心です" className="bg-secondary" />

        <PageCta
          title="最初の一歩は、写真を1枚送るだけ。"
          subtitle="看板の種類が決まっていなくても大丈夫です。写真と業種、予算感をお送りいただければ、翌営業日までにご提案と概算をお返しします。"
          location="flow"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

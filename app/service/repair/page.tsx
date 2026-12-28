import type { Metadata } from "next"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Band, CheckLines, FeeLines, InlineLink, MoreLink } from "@/components/service/blocks"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { REPAIR_FEES } from "@/data/service-fees"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guidePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { FlowSteps } from "@/components/site/flow-steps"
import { withCommonFaqs } from "@/data/common-faqs"

const HERO = visual("hero-repair")
const HERO_IMG = HERO.src
const ST = "/images/sign-types"

export const metadata: Metadata = pageMetadata({
  title: "看板の修理・LED交換・リニューアルは全国対応｜点かない・色あせ・剥がれを写真で診断｜店舗看板ナビ",
  description:
    "看板の修理を47都道府県で承ります。電飾看板が点かない・ちらつく（LEDモジュール・電源交換22,000円〜）、蛍光灯のLED化33,000円〜、表の面の張り替え27,500円〜、表示シートの貼り替え16,500円〜、取付部のぐらつき補修。他社製の看板もOK。写真を送るだけで修理か作り替えかの判断と概算をご案内します。",
  path: ROUTES.repair,
  image: HERO_IMG,
  imageAlt: "電飾看板のLEDモジュールと配線を交換する作業",
})

const SYMPTOMS = [
  { symptom: "電飾看板が点かない・一部が暗い", cause: "LEDモジュールの寿命、電源ユニットの故障、配線の断線・水の浸入", fix: "LEDモジュール・電源の交換", fee: "22,000円〜" },
  { symptom: "蛍光灯がチラつく・電気代が高い", cause: "蛍光灯・安定器の寿命。古い内照式看板に多い", fix: "LEDバーライトへの交換（LED化）", fee: "33,000円〜" },
  { symptom: "表の面が割れた・たわんでいる", cause: "年数によるアクリルの傷み、台風や飛んできた物", fix: "表の面（アクリルや布のようなシート）の張り替え", fee: "27,500円〜" },
  { symptom: "文字やシートが剥がれた・色あせた", cause: "カッティングシートや出力シートの寿命（3〜7年）", fix: "表示シートの貼り替え（デザイン込み）", fee: "16,500円〜" },
  { symptom: "看板がぐらつく・風で音がする", cause: "アンカー・ボルトの緩み、ブラケットのサビ", fix: "増し締め・ブラケット交換・再固定", fee: "16,500円〜" },
  { symptom: "塗装がはげた・サビが出た", cause: "鉄部の塗膜劣化。自立看板・ポールに多い", fix: "ケレン＋防錆塗装・塗り替え", fee: "お見積もり" },
]

const MENU = [
  // LED交換はヒーローと同じ写真にならないよう画像スロットを使う
  { title: "LED交換・LED化", desc: "不点灯のLEDモジュール・電源ユニットの交換。蛍光灯の内照式看板はLEDバーライトに替えると消費電力が1/2〜1/3になり、交換の手間も減ります。", img: visual("repair-menu-led") },
  { title: "表の面・シートの張り替え", desc: "看板の枠や箱はそのまま、表示面だけを新しく。店名変更・メニュー変更・デザイン刷新を低コストで実現します。", img: { src: "/images/explain/scene/inuki-fit.jpg", alt: "電飾看板の箱に、新しい店名の面をはめているところ" } },
  { title: "取付部の補修・再固定", desc: "緩んだアンカーの打ち替え、サビたブラケットの交換、落下防止ワイヤーの追加。点検とセットで安心を。", img: { src: `${ST}/channel-letter/install-anchor.jpg`, alt: "手袋をした手で看板をアンカーに固定する作業" } },
  { title: "塗り替え・部分リニューアル", desc: "自立看板の支柱やポールの防錆塗装、枠の塗り替え。立体文字の一部交換、色の変更にも対応します。", img: { src: `${ST}/freestanding-sign/make-welding.jpg`, alt: "看板の鋼材フレームを溶接する職人" } },
]

const JUDGE = [
  { title: "修理がおすすめ", items: ["設置から10年未満で、枠や箱がしっかりしている", "不具合がLED・電源・シートなど“部品”に限られる", "店名やデザインを変えずに使い続けたい", "予算を5万円前後に抑えたい"], tone: "card" as const },
  { title: "作り替えがおすすめ", items: ["設置から10年以上で、枠・箱・取付部にサビや変形がある", "表の面と電気系統の両方が傷んでいる", "店名変更・業態変更でデザインを一新したい", "古い蛍光灯看板で、電気代と交換の手間を減らしたい"], tone: "primary" as const },
]

const FLOW = [
  { n: "01", title: "症状と写真を送る", desc: "「右半分が点かない」「シートが剥がれた」など症状と、看板の全体・不具合箇所の写真をLINEかフォームで。", img: { src: "/images/photo-guide/storefront-wide.jpg", alt: "看板の全体が写るように正面から撮った店舗の写真" } },
  { n: "02", title: "写真で診断・概算", desc: "翌営業日までに原因の見立てと修理費の概算、修理か作り替えかの判断をお伝えします。", img: { src: `${ST}/plate-sign/flow/flow-02-estimate.jpg`, alt: "ノートパソコンで修理費の見積もりを確認する様子" } },
  { n: "03", title: "現地で確認・修理", desc: "部材を用意して地域の協力職人が伺います。多くは半日で完了。高所は高所作業車を手配します。", img: { src: `${ST}/plate-sign/construction/scene-04-high-pro.jpg`, alt: "高所作業車に乗って2階の電飾看板を修理する職人" } },
  { n: "04", title: "完了報告", desc: "修理後の点灯・固定状態を写真でご報告。修理箇所は保証付きです。", img: { src: `${ST}/plate-sign/flow/flow-06-installation.jpg`, alt: "修理を終えた看板を見上げて仕上がりを確認する職人" } },
]

const FAQS: FaqItem[] = [
  {
    id: "other",
    question: "他社で作った看板でも修理できますか？",
    answer:
      "はい。製作元がわからない看板でも、写真から構造を判断して修理します。LEDや電源は、一般に出回っている部品で交換できることがほとんどです。",
  },
  {
    id: "price",
    question: "修理費用の目安は？",
    answer:
      "LEDモジュール・電源の交換は22,000円〜、蛍光灯のLED化は33,000円〜、表の面の張り替えは27,500円〜、シートの貼り替えは16,500円〜が目安です。2階以上は高所作業車（33,000〜66,000円）が加わります。写真をお送りいただければ事前に確定します。",
  },
  {
    id: "diagnosis-fee",
    question: "見に来てもらうだけでも費用はかかりますか？",
    answer:
      "写真での診断は無料です。現地での出張診断は16,500円〜ですが、そのまま修理をご依頼いただく場合は無料になります。",
  },
  {
    id: "led",
    question: "蛍光灯の看板をLEDにすると何が変わりますか？",
    answer:
      "消費電力が1/2〜1/3になり電気代が下がります。LEDの寿命は約4万時間（1日10時間点灯で10年以上）で、蛍光灯のように1〜2年ごとに交換する手間もなくなります。明るさのムラも減り、看板がきれいに見えます。",
  },
  {
    id: "rename",
    question: "店名が変わりました。看板の枠はそのまま使えますか？",
    answer:
      "枠や箱がしっかりしていれば、表の面やシートの張り替えだけで店名・デザインを一新できます。新しく作るより大幅に安く、施工も短時間です。写真を送っていただければ、使えるかどうか判断します。",
  },
  {
    id: "area",
    question: "地方の店舗でも対応してもらえますか？",
    answer:
      "47都道府県すべてに対応しています。名古屋・東京・千葉・大阪・福岡・札幌の拠点と、グループ全国50拠点以上のネットワーク、各地域の協力職人が伺います。離島・山間部は交通費が別途かかる場合があります。",
  },
]

export default function RepairPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: "看板の修理・LED交換・リニューアルサービス（全国対応）",
          description: metadata.description ?? "",
          path: ROUTES.repair,
          image: HERO_IMG,
        })}
      />
      <main>
        <PageHero
          title={"点かない・色あせ・剥がれ。\n看板の修理、全国どこでも。"}
          lead="写真を送っていただければ、原因の見立てと修理費の概算、「修理か作り替えか」の判断を翌営業日までにお返しします。LED交換・他社製の看板もOK。"
          intro="電飾看板が点かない、蛍光灯がチラつく、シートが剥がれた、風でぐらつく。写真を送っていただければ、原因の見立てと修理費の概算、「修理か作り替えか」の判断を翌営業日までにお返しします。他社で作った看板も、製作元がわからない看板も対応します。"
          breadcrumbs={[{ label: "看板修理・リニューアル" }]}
          image={HERO}
          badges={["全国47都道府県対応", "他社製の看板もOK", "写真での診断は無料"]}
          facts={[
            { label: "LED・電源交換", value: "22,000円〜" },
            { label: "シート貼り替え", value: "16,500円〜" },
            { label: "対応エリア", value: "全国47都道府県" },
          ]}
          primary={{ label: "修理の見積もりを依頼", href: contactHref({ st: "看板の修理・LED交換" }) }}
          lineLabel="LINEで看板の写真を送る"
          location="repair"
        />

        <Band labelledBy="symptom-heading">
          <SectionHeading id="symptom-heading" title="いま、どんな症状ですか？" lead="近いものを探してみてください。写真を送っていただければ、ほとんどの症状は見ただけで原因の見当がつきます。" />
          <ul className="mt-8 divide-y divide-border border-y border-border md:mt-10">
            {SYMPTOMS.map((s) => (
              <li key={s.symptom} className="grid gap-x-10 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:py-7">
                <div>
                  <h3 className="text-xl font-black leading-snug text-primary md:text-[1.375rem]">
                    <Jp>{s.symptom}</Jp>
                  </h3>
                  <p className="mt-2 text-base leading-[1.8] text-foreground">
                    <span className="font-bold text-primary">よくある原因　</span>
                    {s.cause}
                  </p>
                  <p className="mt-0.5 text-base leading-[1.8] text-foreground">
                    <span className="font-bold text-primary">直し方　</span>
                    {s.fix}
                  </p>
                </div>
                <p className="text-[1.375rem] font-black leading-snug text-primary md:text-right md:text-2xl">{s.fee}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[15px] leading-[1.8] text-foreground">税込の目安です。高い場所で作業車を使うときは、33,000〜66,000円が加わります。</p>
        </Band>

        <PhotoCtaBand
          title="不具合の写真を送るだけで、原因と修理費の目安をお答えします"
          subtitle="看板の全体と、不具合のある箇所のアップを各1枚。夜に点灯した状態の写真があると、電気系統の診断が正確になります。"
          location="repair"
          st="看板の修理・LED交換"
        />

        <Band labelledBy="menu-heading">
          <SectionHeading id="menu-heading" title="全部作り直さなくても、直せます" lead="枠や箱がしっかりしていれば、傷んだところだけの交換で済みます。" />
          <PhotoColumns cols={2} className="mt-8 md:mt-10" items={MENU.map((m) => ({ id: m.title, title: m.title, text: m.desc, image: m.img }))} />
        </Band>

        <Band labelledBy="judge-heading" tone="tint">
          <SectionHeading id="judge-heading" title="直すのと作り替え、どちらが得？" lead="写真を見れば判断できます。まよったら、両方の見積もりをお出しします。" />
          <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2">
            {JUDGE.map((j) => {
              const dark = j.tone === "primary"
              return (
                <div key={j.title} className={`rounded-3xl p-6 md:p-9 ${dark ? "bg-primary text-primary-foreground" : "bg-card ring-1 ring-border"}`}>
                  <h3 className={`text-[1.375rem] font-black leading-snug md:text-2xl ${dark ? "" : "text-primary"}`}>
                    <Jp>{j.title}</Jp>
                  </h3>
                  <CheckLines items={j.items} dark={dark} className="mt-5" />
                  {dark && (
                    <Link href={ROUTES.signTypes} className="mt-7 inline-flex min-h-[3.25rem] items-center gap-2 rounded-full bg-accent px-6 text-base font-bold text-accent-foreground transition-transform hover:-translate-y-0.5">
                      新しい看板の種類と価格を見る
                      <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        </Band>

        <Band id="fees" labelledBy="fees-heading">
          <SplitSection id="fees-heading" title="修理にかかる費用" lead="税込の目安で、部品代も含みます。写真を送っていただければ、作業の前に金額が決まります。">
            <FeeLines rows={REPAIR_FEES} />
            <p className="mt-4 text-[15px] leading-[1.8] text-foreground">
              LEDに替えたときの電気代の違いは
              <InlineLink href={guidePath("led-sign-electricity")}>電飾看板の電気代とLED化</InlineLink>
              で計算できます。
            </p>
          </SplitSection>
        </Band>

        <Band labelledBy="flow-heading" tone="tint">
          <SectionHeading id="flow-heading" title="修理の流れ" lead="ご相談から修理が終わるまで、ふつう1〜2週間です。部品の取り寄せが必要なときは、先にお伝えします。" />
          <FlowSteps steps={FLOW} className="mt-8 md:mt-10" />
          <div className="mt-6 flex flex-col gap-x-7 gap-y-1 sm:flex-row md:mt-8">
            <MoreLink href={ROUTES.inspection}>まず点検してほしい方へ</MoreLink>
            <MoreLink href={ROUTES.removal}>外したい方へ</MoreLink>
          </div>
        </Band>

        <FaqSection items={withCommonFaqs(FAQS, ["payment", "estimate-only"])} title="看板の修理、よくあるご質問" location="repair-faq" />

        <PageCta
          title="不具合の写真を1枚、送ってください。"
          subtitle="原因の見立てと修理費の概算、修理か作り替えかの判断を翌営業日までにお返しします。写真での診断は無料です。"
          location="repair"
          st="看板の修理・LED交換"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

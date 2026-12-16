import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { REPAIR_FEES } from "@/data/service-fees"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guidePath } from "@/lib/routes"
import { visual } from "@/lib/visual"

const HERO_IMG = "/images/sign-types/channel-letter/make-wiring.jpg"
const ST = "/images/sign-types"

export const metadata: Metadata = pageMetadata({
  title: "看板の修理・LED交換・リニューアルは全国対応｜点かない・色あせ・剥がれを写真で診断｜店舗看板ナビ",
  description:
    "看板の修理を47都道府県で承ります。電飾看板が点かない・ちらつく（LEDモジュール・電源交換22,000円〜）、蛍光灯のLED化33,000円〜、面板の張り替え27,500円〜、表示シートの貼り替え16,500円〜、取付部のぐらつき補修。他社製の看板もOK。写真を送るだけで修理か作り替えかの判断と概算をご案内します。",
  path: ROUTES.repair,
  image: HERO_IMG,
  imageAlt: "電飾看板のLEDモジュールと配線を交換する作業",
})

const SYMPTOMS = [
  { symptom: "電飾看板が点かない・一部が暗い", cause: "LEDモジュールの寿命、電源ユニットの故障、配線の断線・水の浸入", fix: "LEDモジュール・電源の交換", fee: "22,000円〜" },
  { symptom: "蛍光灯がチラつく・電気代が高い", cause: "蛍光灯・安定器の寿命。古い内照式看板に多い", fix: "LEDバーライトへの交換（LED化）", fee: "33,000円〜" },
  { symptom: "面板が割れた・たわんでいる", cause: "アクリルの経年劣化、台風や飛来物", fix: "面板（アクリル・FFシート）の張り替え", fee: "27,500円〜" },
  { symptom: "文字やシートが剥がれた・色あせた", cause: "カッティングシートや出力シートの寿命（3〜7年）", fix: "表示シートの貼り替え（デザイン込み）", fee: "16,500円〜" },
  { symptom: "看板がぐらつく・風で音がする", cause: "アンカー・ボルトの緩み、ブラケットのサビ", fix: "増し締め・ブラケット交換・再固定", fee: "16,500円〜" },
  { symptom: "塗装がはげた・サビが出た", cause: "鉄部の塗膜劣化。自立看板・ポールに多い", fix: "ケレン＋防錆塗装・塗り替え", fee: "お見積もり" },
]

const MENU = [
  // LED交換はヒーローと同じ写真にならないよう画像スロットを使う
  { title: "LED交換・LED化", desc: "不点灯のLEDモジュール・電源ユニットの交換。蛍光灯の内照式看板はLEDバーライトに替えると消費電力が1/2〜1/3になり、交換の手間も減ります。", img: visual("repair-menu-led") },
  { title: "面板・シートの張り替え", desc: "看板の枠や箱はそのまま、表示面だけを新しく。店名変更・メニュー変更・デザイン刷新を低コストで実現します。", img: { src: `${ST}/window-sign/whatis-cutting.jpg`, alt: "カッティングシートで切り出した新しい表示文字" } },
  { title: "取付部の補修・再固定", desc: "緩んだアンカーの打ち替え、サビたブラケットの交換、落下防止ワイヤーの追加。点検とセットで安心を。", img: { src: `${ST}/channel-letter/install-anchor.jpg`, alt: "手袋をした手で看板をアンカーに固定する作業" } },
  { title: "塗り替え・部分リニューアル", desc: "自立看板の支柱やポールの防錆塗装、枠の塗り替え。立体文字の一部交換、色の変更にも対応します。", img: { src: `${ST}/freestanding-sign/make-welding.jpg`, alt: "看板の鋼材フレームを溶接する職人" } },
]

const JUDGE = [
  { title: "修理がおすすめ", items: ["設置から10年未満で、枠や箱がしっかりしている", "不具合がLED・電源・シートなど“部品”に限られる", "店名やデザインを変えずに使い続けたい", "予算を5万円前後に抑えたい"], tone: "card" as const },
  { title: "作り替えがおすすめ", items: ["設置から10年以上で、枠・箱・取付部にサビや変形がある", "面板と電気系統の両方が傷んでいる", "店名変更・業態変更でデザインを一新したい", "古い蛍光灯看板で、電気代と交換の手間を減らしたい"], tone: "primary" as const },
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
      "はい。製作元がわからない看板でも、写真から構造を判断して修理します。LEDモジュールや電源ユニットは汎用の部材で交換できることがほとんどです。",
  },
  {
    id: "price",
    question: "修理費用の目安は？",
    answer:
      "LEDモジュール・電源の交換は22,000円〜、蛍光灯のLED化は33,000円〜、面板の張り替えは27,500円〜、シートの貼り替えは16,500円〜が目安です。2階以上は高所作業車（33,000〜66,000円）が加わります。写真をお送りいただければ事前に確定します。",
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
      "枠や箱がしっかりしていれば、面板やシートの張り替えだけで店名・デザインを一新できます。新しく作るより大幅に安く、施工も短時間です。写真を送っていただければ、使えるかどうか判断します。",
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
          eyebrow="SIGN REPAIR"
          title={"点かない・色あせ・剥がれ。\n看板の修理とLED交換、全国どこでも。"}
          lead="電飾看板が点かない、蛍光灯がチラつく、シートが剥がれた、風でぐらつく。写真を送っていただければ、原因の見立てと修理費の概算、「修理か作り替えか」の判断を翌営業日までにお返しします。他社で作った看板も、製作元がわからない看板も対応します。"
          breadcrumbs={[{ label: "看板修理・リニューアル" }]}
          image={{ src: HERO_IMG, alt: "電飾看板のLEDモジュールと配線を交換する作業" }}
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

        <section aria-labelledby="symptom-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="symptom-heading" eyebrow="SYMPTOMS" title="症状から探す、原因と修理の目安" lead="よくある不具合と対処法です。写真があれば、ほとんどの症状はその場で原因を見立てられます。" />
            <div className="mt-10 overflow-x-auto rounded-2xl bg-card ring-1 ring-border md:mt-12">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-5 py-4 font-bold">症状</th>
                    <th className="px-5 py-4 font-bold">よくある原因</th>
                    <th className="px-5 py-4 font-bold">対処</th>
                    <th className="px-5 py-4 font-bold">費用目安</th>
                  </tr>
                </thead>
                <tbody>
                  {SYMPTOMS.map((s) => (
                    <tr key={s.symptom} className="border-b border-border last:border-0">
                      <td className="px-5 py-4 font-bold text-primary">{s.symptom}</td>
                      <td className="px-5 py-4 text-muted-foreground">{s.cause}</td>
                      <td className="px-5 py-4 text-foreground/85">{s.fix}</td>
                      <td className="px-5 py-4 font-black text-primary">{s.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">※税込の目安。高所作業車が必要な場合は33,000〜66,000円が加わります。</p>
          </div>
        </section>

        <section aria-labelledby="menu-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="menu-heading" eyebrow="MENU" title="修理・リニューアルのメニュー" />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
              {MENU.map((m) => (
                <li key={m.title} className="flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border">
                  <div className="relative aspect-[4/3] bg-muted">
                    <Image src={m.img.src} alt={m.img.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-black text-primary">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PhotoCtaBand
          title="不具合の写真を送るだけで、原因と修理費の目安をお答えします"
          subtitle="看板の全体と、不具合のある箇所のアップを各1枚。夜に点灯した状態の写真があると、電気系統の診断が正確になります。"
          location="repair"
          st="看板の修理・LED交換"
        />

        <section id="fees" aria-labelledby="fees-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="fees-heading" eyebrow="FEES" title="修理費用の目安" lead="税込の目安です。部材費を含みます。写真をお送りいただければ、事前に確定します。" />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
              {REPAIR_FEES.map((f) => (
                <div key={f.label} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                  <p className="text-xs font-bold text-muted-foreground">{f.label}</p>
                  <p className="mt-1 text-xl font-black text-primary">{f.value}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              電気代の計算やLED化の効果は
              <Link href={guidePath("led-sign-electricity")} className="mx-1 font-bold text-primary underline decoration-accent underline-offset-4">
                電飾看板の電気代とLED化
              </Link>
              の記事で解説しています。
            </p>
          </div>
        </section>

        <section aria-labelledby="judge-heading" className="bg-secondary">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="judge-heading" eyebrow="REPAIR OR REPLACE" title="修理と作り替え、どちらが得か" lead="写真を見れば判断できます。迷ったら両方の見積もりをお出しします。" />
            <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
              {JUDGE.map((j) => (
                <div key={j.title} className={`rounded-3xl p-6 md:p-8 ${j.tone === "primary" ? "bg-primary text-primary-foreground" : "bg-card ring-1 ring-border"}`}>
                  <h3 className={`text-xl font-black ${j.tone === "primary" ? "" : "text-primary"}`}>{j.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {j.items.map((it) => (
                      <li key={it} className={`flex items-start gap-2 text-sm ${j.tone === "primary" ? "text-primary-foreground/85" : "text-foreground/85"}`}>
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  {j.tone === "primary" && (
                    <Link href={ROUTES.signTypes} className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground">
                      新しい看板の種類と価格を見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="flow-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="flow-heading" eyebrow="FLOW" title="修理の流れ" lead="ご相談から修理完了まで、通常1〜2週間。部材の取り寄せが必要な場合はご案内します。" />
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
              {FLOW.map((s) => (
                <li key={s.n} className="flex gap-4 rounded-2xl bg-card p-3 ring-1 ring-border sm:flex-col sm:gap-0 sm:overflow-hidden sm:p-0">
                  <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-full sm:rounded-none">
                    <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 112px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1 sm:p-5">
                    <p className="text-xl font-black leading-none text-accent sm:text-2xl">{s.n}</p>
                    <h3 className="mt-1.5 font-bold text-primary sm:mt-2">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:mt-2">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href={ROUTES.inspection} className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-bold text-primary ring-1 ring-border hover:bg-secondary">
                まず点検してほしい方へ <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={ROUTES.removal} className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-bold text-primary ring-1 ring-border hover:bg-secondary">
                撤去したい方へ <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <FaqSection items={FAQS} lead="看板の修理についてよく寄せられる質問にお答えします" />

        <PageCta
          title="不具合の写真を1枚、送ってください。"
          subtitle="原因の見立てと修理費の概算、修理か作り替えかの判断を翌営業日までにお返しします。写真での診断は無料です。"
          formLabel="修理の見積もりを依頼"
          lineLabel="LINEで看板の写真を送る"
          location="repair"
          st="看板の修理・LED交換"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

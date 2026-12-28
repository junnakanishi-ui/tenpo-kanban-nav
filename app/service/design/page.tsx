import type { Metadata } from "next"
import Image from "next/image"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/site/section-heading"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Band, CheckLines, InlineLink, MoreLink, PhotoMosaic } from "@/components/service/blocks"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { DESIGN_FEES } from "@/data/installation-fees"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guidePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { FlowSteps } from "@/components/site/flow-steps"
import { withCommonFaqs } from "@/data/common-faqs"

const HERO = visual("hero-design")
const HERO_IMG = HERO.src
const ST = "/images/sign-types"

export const metadata: Metadata = pageMetadata({
  title: "看板デザインの制作｜デザイン費5,500円〜・設置写真への合成イメージで確認・製作から施工まで一式｜店舗看板ナビ",
  description:
    "看板のデザイン制作を5,500円〜で承ります。店名だけのシンプルなレイアウトから、ロゴ・写真・イラストを使ったオリジナルデザインまで。店舗の写真に看板を合成した完成イメージで確認でき、配色・フォント・文言は集客目線でご提案。ロゴがなくてもOK、Illustrator・Canvaのデータ入稿も可。デザインから製作・全国施工まで一式で対応します。",
  path: ROUTES.design,
  image: HERO_IMG,
  imageAlt: "店舗写真に看板デザインを合成して確認している様子",
})

const PLANS = DESIGN_FEES.map((f, i) => ({
  ...f,
  desc: [
    "店名・業種・電話番号などの文字情報を、読みやすいフォントと配色でレイアウト。プレート看板・ウィンドウサイン・のぼりに。",
    "お持ちのロゴや店舗写真を配置。カフェ・サロン・クリニックの店名看板、メニューを見せるスタンド看板に。",
    "イラストや複数の写真を組み合わせた販促デザイン。店頭幕・のぼり・ウィンドウの全面デザインに。",
    "ロゴ制作を含むゼロからのデザイン。開業時の看板一式を、統一したトーンでまとめて設計します。",
  ][i],
  example: ["「ラーメン ○○」の店名看板", "ロゴ入りのサロン看板", "季節メニューの店頭幕", "開業時の看板一式"][i],
}))

const DECIDE = [
  { img: visual("design-decide-color"), title: "配色", desc: "背景と文字の明るさの差で、読みやすく。業種のイメージ（和食＝黒×金、クリニック＝白×青、カフェ＝木目×白）に合わせます。" },
  { img: visual("design-decide-font"), title: "フォント", desc: "遠くから読める太めのゴシックを基本に、和食は筆文字、サロンはセリフ体など、お店の雰囲気で選びます。" },
  { img: visual("design-decide-copy"), title: "文言と情報の優先順位", desc: "業態名→店名→営業時間→電話番号の順に大きく。「何の店か」が3秒で伝わる構成にします。" },
  { img: visual("design-decide-size"), title: "大きさと、読める距離", desc: "文字の高さ1cmで約4〜5m読める目安から、通りの幅と見る距離に合わせて文字サイズを決めます。" },
]

const FLOW = [
  { n: "01", title: "ヒアリング", desc: "店舗の写真、業種、載せたい文言、好きな雰囲気の写真をLINEかフォームで。ロゴがあればデータを。", img: { src: `${ST}/plate-sign/preparation/scene-03-design-memo.jpg`, alt: "参考にしたい看板の写真と、要望を書き込んだデザインメモ" } },
  { n: "02", title: "看板の種類・サイズのご提案", desc: "建物と通りに合わせて、看板の種類・サイズ・設置位置と概算をご提案。", img: { src: `${ST}/window-sign/flow-consult.jpg`, alt: "タブレットで看板の種類とサイズの提案を確認する店舗スタッフ" } },
  { n: "03", title: "デザイン案と合成イメージ", desc: "設置場所の写真に看板を合成した完成イメージでデザインを確認。昼と夜の見え方も。", img: { src: `${ST}/channel-letter/flow-ar.jpg`, alt: "タブレットで店舗に看板を合成した完成イメージを確認する様子" } },
  { n: "04", title: "修正・決定", desc: "色・文言・レイアウトの修正に対応。ご納得いただいてから製作データを確定します。", img: { src: `${ST}/plate-sign/flow/flow-04-design.jpg`, alt: "デザイナーがモニターで看板のデザインデータを仕上げる様子" } },
  { n: "05", title: "製作・施工", desc: "確定データで製作。製作のみの発送も、全国施工も対応します。", img: { src: `${ST}/plate-sign/flow/flow-05-production.jpg`, alt: "確定したデータで看板を出力する工場のプリンター" } },
]

const GALLERY = [
  { src: `${ST}/channel-letter/gallery-orvena-lit.jpg`, alt: "黒壁に白く光るカフェの店名", tag: "カフェ" },
  { src: `${ST}/projecting-sign/gallery-cafe-yellow.jpg`, alt: "黄色が目を引くカフェの突き出し看板", tag: "配色" },
  { src: `${ST}/storefront-banner/gallery-ramen-isshin.jpg`, alt: "筆文字のラーメン店の店頭幕", tag: "筆文字" },
  { src: `${ST}/stand-sign/scene-nail.jpg`, alt: "ネイルサロンのメニューを載せたスタンド看板", tag: "メニュー" },
  { src: `${ST}/window-sign/gallery-dental.jpg`, alt: "歯科医院の診療時間を入れたウィンドウサイン", tag: "クリニック" },
  { src: `${ST}/channel-letter/gallery-yuimaru-dental.jpg`, alt: "カラフルな文字の歯科医院の看板", tag: "親しみ" },
  { src: `${ST}/stand-sign/scene-happyhour.jpg`, alt: "ハッピーアワーを告知するスタンド看板", tag: "販促" },
  { src: `${ST}/freestanding-sign/gallery-pole-yellow.jpg`, alt: "黄色に白い文字の、よく目立つポール看板", tag: "ロードサイド" },
]

const DATA_OK = [
  "Illustrator（ai・eps）：文字はアウトライン化、CMYK、実寸または1/10で",
  "PDF・PNG：実寸で100〜150dpi程度の解像度があれば製作できます",
  "Canva：PDF（印刷用）で書き出したデータをお送りください",
  "手書きのラフ・スマホのスクリーンショット：こちらでデータ化します（デザイン費内）",
]

const FAQS: FaqItem[] = [
  { id: "logo", question: "ロゴがありません。看板は作れますか？", answer: "作れます。店名の文字を看板用に整える「文字だけのレイアウト」（5,500円〜）で十分きれいに仕上がります。ロゴから作りたい場合は「ゼロから作るオリジナルデザイン」（22,000円〜）で看板と一緒に設計します。" },
  { id: "revision", question: "修正は何回までできますか？", answer: "色・文言・配置の修正は、ご納得いただくまで対応します。大きく方向性が変わるデザインの作り直しは、事前にご相談のうえ追加費用をご案内することがあります。" },
  { id: "data", question: "自分で作ったデータで製作だけ頼めますか？", answer: "もちろんです。Illustrator・PDF・PNG・Canvaのデータで入稿いただければ、デザイン費はかかりません。製作前にデータを確認し、解像度や色の問題があればご連絡します。" },
  { id: "composite", question: "完成イメージはどうやって確認できますか？", answer: "お送りいただいた店舗の写真に、看板のデザインを実寸比率で合成した画像でご確認いただけます。昼と夜、正面と斜めなど、必要な角度でお作りします。" },
  { id: "only-design", question: "デザインだけ頼んで、製作は別のところでもいい？", answer: "はい。デザインデータの納品のみも承ります。ただし、当社で製作・施工まで一式でご依頼いただいた場合は、看板の種類に合わせたデータの最適化まで含まれるため、仕上がりとコストの両面でおすすめです。" },
  { id: "time", question: "デザインにはどれくらい時間がかかりますか？", answer: "ヒアリングから初回のデザイン案まで3〜5営業日が目安です。オープン日が決まっている場合は、製作・施工の納期から逆算してスケジュールをご案内します。" },
]

export default function DesignPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: "看板デザイン制作サービス",
          description: metadata.description ?? "",
          path: ROUTES.design,
          image: HERO_IMG,
        })}
      />
      <main>
        <PageHero
          title={"集客目線の、看板デザイン。\n完成イメージを見て決める。"}
          lead="「きれい」より「3秒で何の店かわかる」を優先して設計します。店舗の写真に看板を合成した完成イメージで確認でき、デザイン費は5,500円〜。"
          intro="看板のデザインは「きれい」より「3秒で何の店かわかる」が先。配色・フォント・文言の優先順位を集客目線で設計し、店舗の写真に看板を合成した完成イメージでご確認いただきます。デザイン費は5,500円〜、ロゴがなくても大丈夫。デザインから製作・全国施工まで一式で対応します。"
          breadcrumbs={[{ label: "看板デザイン制作" }]}
          image={HERO}
          badges={["デザイン費 5,500円〜", "合成イメージで確認", "データ入稿なら無料"]}
          facts={[
            { label: "デザイン費（税込）", value: "5,500円〜" },
            { label: "初回案まで", value: "3〜5営業日" },
            { label: "修正", value: "納得いくまで対応" },
          ]}
          primary={{ label: "デザインの相談をする", href: contactHref({ st: "看板のデザイン相談" }) }}
          lineLabel="LINEで写真と希望を送る"
          location="design"
        />

        <Band id="plans" labelledBy="plans-heading">
          <SectionHeading id="plans-heading" title="デザインを頼むと、いくら？" lead="どこまで任せたいかで変わります。看板づくりと一緒に頼む場合の目安です（税込）。印刷用のデータがあれば0円です。" />
          <ul className="mt-8 divide-y divide-border border-y border-border md:mt-10">
            {PLANS.map((p) => (
              <li key={p.label} className="grid gap-x-10 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:py-7">
                <div>
                  <h3 className="text-xl font-black leading-snug text-primary md:text-[1.375rem]">
                    <Jp>{p.label}</Jp>
                  </h3>
                  <p className="mt-2 text-base leading-[1.85] text-foreground">{p.desc}</p>
                  <p className="mt-1 text-base leading-[1.85] text-foreground">
                    <span className="font-bold text-primary">たとえば　</span>
                    {p.example}
                  </p>
                </div>
                <p className="text-[1.75rem] font-black leading-tight text-primary md:text-right md:text-[2rem]">{p.value}</p>
              </li>
            ))}
          </ul>
        </Band>

        <Band labelledBy="gallery-heading" tone="tint">
          <SectionHeading id="gallery-heading" title="「この感じで」だけで、伝わります" lead="気に入ったものがあれば教えてください。同じ雰囲気で、お店に合わせてご提案します。" />
          <PhotoMosaic items={GALLERY} className="mt-8 md:mt-10" />
        </Band>

        <PhotoCtaBand
          title="店舗の写真と「こんな雰囲気で」の一言で、デザイン案をお作りします"
          subtitle="好きな看板の写真やお店のインスタがあれば一緒に。合成イメージで完成形を確認してからご注文いただけます。"
          location="design"
          st="看板のデザイン相談"
        />

        <Band labelledBy="decide-heading">
          <SectionHeading id="decide-heading" title="おしゃれより先に、伝わること" lead="通りを歩く人に「何の店か」「入っていいのか」が伝わるように、4つのことを順番に決めていきます。" />
          <PhotoColumns cols={2} className="mt-8 md:mt-10" items={DECIDE.map((d) => ({ id: d.title, title: d.title, text: d.desc, image: d.img }))} />
          <p className="mt-9 text-base leading-[1.85] text-foreground">
            もっと知りたい方は、
            <InlineLink href={guidePath("sign-design-tips")}>目を引く看板デザインのコツ</InlineLink>・
            <InlineLink href={guidePath("sign-colors")}>看板の配色</InlineLink>・
            <InlineLink href={guidePath("sign-fonts")}>看板のフォント</InlineLink>
            の記事もどうぞ。
          </p>
        </Band>

        <Band labelledBy="flow-heading" tone="tint">
          <SectionHeading id="flow-heading" title="デザインが決まるまでの流れ" lead="お店の写真に看板をはめ込んだ「できあがりの画像」を見てから決められるので、思っていたのと違う、がありません。" />
          <FlowSteps steps={FLOW} className="mt-8 md:mt-10" />
        </Band>

        <Band labelledBy="data-heading">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted md:rounded-3xl lg:col-span-6">
              <Image src={`${ST}/storefront-banner/whatis-print.jpg`} alt="お客様のデータから看板を印刷しているところ" fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 94vw" className="object-cover" />
            </div>
            <div className="lg:col-span-6">
              <h2 id="data-heading" className="text-[1.625rem] font-black leading-[1.4] text-primary md:text-[2rem]">
                <Jp>自分で作ったデータでも、看板にできます</Jp>
              </h2>
              <p className="mt-4 text-base leading-[1.9] text-foreground">
                データがあれば、デザインの費用はかかりません。作る前にこちらで確認して、画像の粗さや色に問題があればお知らせします。
              </p>
              <CheckLines items={DATA_OK} className="mt-5" />
              <div className="mt-5 flex flex-col gap-x-7 sm:flex-row">
                <MoreLink href={guidePath("print-data-guide")}>データの作り方を読む</MoreLink>
                <MoreLink href={ROUTES.productionOnly}>看板だけのご依頼</MoreLink>
              </div>
            </div>
          </div>
        </Band>

        <FaqSection items={withCommonFaqs(FAQS, ["small", "payment"])} title="デザインの、よくあるご質問" location="design-faq" className="bg-secondary" />

        <PageCta
          title="店舗の写真と、載せたい文言を送ってください。"
          subtitle="看板の種類・サイズ・デザインの方向性と概算を翌営業日までにご提案します。相談は無料、合成イメージで完成形を見てから決められます。"
          location="design"
          st="看板のデザイン相談"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

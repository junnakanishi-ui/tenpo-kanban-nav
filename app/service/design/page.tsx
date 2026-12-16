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
import { DESIGN_FEES } from "@/data/installation-fees"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, guidePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { PhotoCard } from "@/components/site/photo-card"

const HERO_IMG = "/images/sign-types/channel-letter/flow-design.jpg"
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
  { img: visual("design-decide-color"), title: "配色", desc: "背景と文字の明度差で視認性を確保。業種のイメージ（和食＝黒×金、クリニック＝白×青、カフェ＝木目×白）に合わせます。" },
  { img: visual("design-decide-font"), title: "フォント", desc: "遠くから読める太めのゴシックを基本に、和食は筆文字、サロンはセリフ体など、お店の雰囲気で選びます。" },
  { img: visual("design-decide-copy"), title: "文言と情報の優先順位", desc: "業態名→店名→営業時間→電話番号の順に大きく。「何の店か」が3秒で伝わる構成にします。" },
  { img: visual("design-decide-size"), title: "サイズと視認距離", desc: "文字高1cmで約4〜5m読める目安から、通りの幅と見る距離に合わせて文字サイズを決めます。" },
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
  { src: `${ST}/stand-sign/design-nail.jpg`, alt: "ネイルサロンのメニューを載せたスタンド看板", tag: "メニュー" },
  { src: `${ST}/window-sign/gallery-dental.jpg`, alt: "歯科医院の診療時間を入れたウィンドウサイン", tag: "クリニック" },
  { src: `${ST}/channel-letter/gallery-yuimaru-dental.jpg`, alt: "カラフルな文字の歯科医院の看板", tag: "親しみ" },
  { src: `${ST}/stand-sign/design-happyhour.jpg`, alt: "ハッピーアワーを告知するスタンド看板", tag: "販促" },
  { src: `${ST}/freestanding-sign/gallery-pole-yellow.jpg`, alt: "黄色と黒の高視認性ポール看板", tag: "ロードサイド" },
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
          eyebrow="SIGN DESIGN"
          title={"集客目線でつくる、看板デザイン。\n設置写真への合成イメージで確認できます。"}
          lead="看板のデザインは「きれい」より「3秒で何の店かわかる」が先。配色・フォント・文言の優先順位を集客目線で設計し、店舗の写真に看板を合成した完成イメージでご確認いただきます。デザイン費は5,500円〜、ロゴがなくても大丈夫。デザインから製作・全国施工まで一式で対応します。"
          breadcrumbs={[{ label: "看板デザイン制作" }]}
          image={{ src: HERO_IMG, alt: "店舗写真に看板デザインを合成して確認している様子" }}
          badges={["デザイン費 5,500円〜", "合成イメージで確認", "データ入稿なら無料"]}
          facts={[
            { label: "デザイン費", value: "5,500円〜（税込）" },
            { label: "初回案まで", value: "3〜5営業日" },
            { label: "修正", value: "納得いくまで対応" },
          ]}
          primary={{ label: "デザインの相談をする", href: contactHref({ st: "看板のデザイン相談" }) }}
          lineLabel="LINEで写真と希望を送る"
          location="design"
        />

        <section id="plans" aria-labelledby="plans-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="plans-heading" eyebrow="PLANS" title="デザイン費の4プラン" lead="税込の目安です。看板の製作・施工と一式でご依頼いただく場合の料金です。" />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
              {PLANS.map((p, i) => (
                <li key={p.label} className={`flex flex-col rounded-2xl p-6 ${i === 1 ? "bg-primary text-primary-foreground" : "bg-card ring-1 ring-border"}`}>
                  <p className={`text-xs font-bold tracking-widest ${i === 1 ? "text-accent" : "text-accent"}`}>PLAN {i + 1}</p>
                  <h3 className={`mt-2 text-lg font-black leading-snug ${i === 1 ? "" : "text-primary"}`}>{p.label}</h3>
                  <p className={`mt-2 text-2xl font-black ${i === 1 ? "text-accent" : "text-primary"}`}>{p.value}</p>
                  <p className={`mt-3 flex-1 text-sm leading-relaxed ${i === 1 ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{p.desc}</p>
                  <p className={`mt-4 text-xs font-bold ${i === 1 ? "text-primary-foreground/70" : "text-muted-foreground"}`}>例：{p.example}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="decide-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="decide-heading" eyebrow="WHAT WE DESIGN" title="看板デザインで決めること" lead="おしゃれさよりも先に、通りを歩く人に「何の店か」「入っていいか」が伝わること。4つの要素を集客目線で設計します。" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
              {DECIDE.map((d, i) => (
                <PhotoCard key={d.title} image={d.img} title={d.title} badge={String(i + 1).padStart(2, "0")}>
                  {d.desc}
                </PhotoCard>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              考え方の詳細は
              <Link href={guidePath("sign-design-tips")} className="mx-1 font-bold text-primary underline decoration-accent underline-offset-4">
                目を引く看板デザインのコツ
              </Link>
              、
              <Link href={guidePath("sign-colors")} className="mx-1 font-bold text-primary underline decoration-accent underline-offset-4">
                看板の配色
              </Link>
              、
              <Link href={guidePath("sign-fonts")} className="mx-1 font-bold text-primary underline decoration-accent underline-offset-4">
                看板のフォント
              </Link>
              の記事で解説しています。
            </p>
          </div>
        </section>

        <section aria-labelledby="gallery-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="gallery-heading" eyebrow="WORKS" title="デザインの事例" lead="「この雰囲気で」とお伝えいただければ、同じテイストでご提案します。" />
            <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-4">
              {GALLERY.map((g) => (
                <li key={g.src} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-2 top-2 rounded-full bg-primary/85 px-2.5 py-1 text-[11px] font-bold text-primary-foreground">{g.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PhotoCtaBand
          title="店舗の写真と「こんな雰囲気で」の一言で、デザイン案をお作りします"
          subtitle="好きな看板の写真やお店のインスタがあれば一緒に。合成イメージで完成形を確認してからご注文いただけます。"
          location="design"
          st="看板のデザイン相談"
        />

        <section aria-labelledby="flow-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="flow-heading" eyebrow="FLOW" title="デザインから設置までの流れ" />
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

        <section aria-labelledby="data-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted">
                <Image src={`${ST}/storefront-banner/whatis-print.jpg`} alt="入稿データから看板を印刷する様子" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-widest text-accent">DATA</p>
                <h2 id="data-heading" className="mt-3 text-2xl font-black text-primary md:text-3xl">ご自身のデータで製作する場合</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">デザインデータをお持ちなら、デザイン費は不要です。製作前にこちらでデータを確認し、解像度や色の問題があればご連絡します。</p>
                <ul className="mt-5 space-y-2.5">
                  {DATA_OK.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-foreground/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={guidePath("print-data-guide")} className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-bold text-primary ring-1 ring-border hover:bg-secondary">
                    入稿ガイドを読む <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href={ROUTES.productionOnly} className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-bold text-primary ring-1 ring-border hover:bg-secondary">
                    製作のみのご依頼 <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FaqSection items={FAQS} lead="看板デザインについてよく寄せられる質問にお答えします" />

        <PageCta
          title="店舗の写真と、載せたい文言を送ってください。"
          subtitle="看板の種類・サイズ・デザインの方向性と概算を翌営業日までにご提案します。相談は無料、合成イメージで完成形を見てから決められます。"
          formLabel="デザインの相談をする"
          lineLabel="LINEで写真と希望を送る"
          location="design"
          st="看板のデザイン相談"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

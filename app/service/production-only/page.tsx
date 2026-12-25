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
import { pageMetadata } from "@/lib/seo"
import { ROUTES, signTypePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { PhotoCard } from "@/components/site/photo-card"
import { Jp } from "@/components/site/jp"

export const metadata: Metadata = pageMetadata({
  title: "看板の製作のみ大歓迎｜取付金具・テンプレート・説明書付きで全国発送｜店舗看板ナビ",
  description:
    "看板の製作だけのご依頼を歓迎します。プレート看板・カルプ文字・ステンレス切文字・チャンネル文字・突き出し看板・ウィンドウサインなどを製作し、取付金具・原寸テンプレート・施工説明書を同梱して全国へ発送。ご自身での取り付け、地元の工務店への依頼、看板業者様の製作外注にも。送料全国一律1,870円〜。",
  path: ROUTES.productionOnly,
  image: "/images/sign-types/channel-letter/make-letters.jpg",
  imageAlt: "工場でチャンネル文字を製作している様子",
})

const WHO = [
  { img: visual("prodonly-who-diy"), title: "ご自身で取り付けたい店舗オーナー様", desc: "プレート看板やカルプ文字は、ビスと両面テープで取り付けられます。原寸テンプレートと説明書付きなので、初めてでも位置決めに迷いません。" },
  { img: visual("prodonly-who-contractor"), title: "内装工事と一緒に工務店へ頼みたい方", desc: "店舗の内装工事をする工務店・内装業者さんに取り付けてもらう場合、看板だけ当社で製作して現場へ直送。施工図面と取付指示書をお渡しします。" },
  { img: visual("prodonly-who-trade"), title: "看板業者・デザイン会社・施工店様", desc: "カルプ文字・ステンレス切文字・チャンネル文字・突き出し看板などの製作外注（OEM）に対応。入稿データからの製作で、御社の施工日に合わせて納品します。" },
  { img: visual("prodonly-who-remote"), title: "遠方・離島など施工が難しい地域の方", desc: "施工費や交通費を抑えたい場合は、製作のみ＋地元の業者さんでの取り付けがおすすめ。全国どこへでも発送します。" },
]

const INCLUDED = [
  { title: "取付用の金具・ビス・両面テープ", desc: "壁の素材に合わせたビス・アンカー・屋外用両面テープを同梱。", tag: "金具・両面テープ", img: visual("prodonly-included-hardware") },
  { title: "原寸テンプレート（立体文字）", desc: "カルプ文字・切文字・チャンネル文字は、壁に貼って穴あけ位置を出せる原寸の型紙付き。", tag: "原寸テンプレート", img: { src: "/images/sign-types/channel-letter/install-template.jpg", alt: "原寸テンプレートを壁に貼り、立体文字の位置を合わせる手元" } },
  { title: "施工説明書・取付図面", desc: "写真付きの手順書と、必要に応じて取付図面・配線図・基礎図面をお渡しします。", tag: "説明書・図面", img: visual("prodonly-included-manual") },
  { title: "水貼りキット（ウィンドウサイン）", desc: "スプレーボトル・スキージー・貼り方説明書を同梱。気泡なくきれいに貼れます。", tag: "水貼りキット", img: { src: "/images/sign-types/window-sign/whatis-tools.jpg", alt: "ウィンドウサインの水貼りに使うスプレー・スキージー・メジャー" } },
]

const DIFFICULTY = [
  { name: "のぼり旗・店頭幕・スタンド看板", level: "★☆☆", tools: "道具不要（ロープ・結束バンド付属）", time: "10〜30分", diy: "◎ どなたでも", slug: "storefront-banner" },
  { name: "ウィンドウサイン（〜1m²）", level: "★☆☆", tools: "付属の水貼りキット", time: "30分〜1時間", diy: "◎ 初めてでもOK", slug: "window-sign" },
  { name: "プレート看板（〜W1200）", level: "★★☆", tools: "電動ドリル・水平器・脚立", time: "1時間前後", diy: "○ DIY経験があれば", slug: "plate-sign" },
  { name: "カルプ文字・アクリル看板", level: "★★☆", tools: "原寸テンプレート・ドリル・両面テープ", time: "1〜2時間", diy: "○ 2人作業がおすすめ", slug: "karup-letter" },
  { name: "ステンレス切文字", level: "★★☆", tools: "原寸テンプレート・ドリル・スタッド接着剤", time: "1〜2時間", diy: "○ 下地確認が必要", slug: "stainless-letter" },
  { name: "突き出し看板", level: "★★★", tools: "壁面アンカー・高所作業", time: "半日", diy: "△ 施工をおすすめ", slug: "projecting-sign" },
  { name: "チャンネル文字（LED）", level: "★★★", tools: "電気工事（電源接続）", time: "半日〜1日", diy: "△ 電気工事店と施工を", slug: "channel-letter" },
  { name: "自立看板", level: "★★★", tools: "基礎工事・重機", time: "2〜3日", diy: "△ 地元工務店か当社施工で", slug: "freestanding-sign" },
]

const EXAMPLES = [
  { name: "カルプ文字 英字6文字（H200mm・白）", price: "39,160円〜", note: "原寸テンプレート・両面テープ・ビス付き", slug: "karup-letter", img: "/images/sign-types/channel-letter/var-karup.jpg" },
  { name: "ステンレス切文字 英字6文字（H200mm・HL）", price: "46,860円〜", note: "原寸テンプレート・スタッドボルト付き", slug: "stainless-letter", img: "/images/sign-types/channel-letter/var-stainless.jpg" },
  { name: "突き出し看板 φ600 LED（印刷込み）", price: "59,950円〜", note: "取付ブラケット・アンカー付き", slug: "projecting-sign", img: "/images/sign-types/projecting-sign/product-led-cafe.jpg" },
  { name: "店頭幕 W900×H1800（印刷込み）", price: "10,010円〜", note: "ハトメ・ロープ付き", slug: "storefront-banner", img: "/images/price-ranges/budget-small.jpg" },
]

const GALLERY = [
  { src: "/images/sign-types/channel-letter/make-wiring.jpg", alt: "チャンネル文字にLEDモジュールを配線する作業", tag: "LED配線" },
  { src: "/images/sign-types/storefront-banner/whatis-print.jpg", alt: "大型プリンターでターポリン幕を印刷する様子", tag: "幕の印刷" },
  { src: "/images/sign-types/freestanding-sign/make-welding.jpg", alt: "自立看板の鋼材フレームを溶接する作業", tag: "フレーム溶接" },
  { src: "/images/sign-types/window-sign/whatis-cutting.jpg", alt: "カッティングシートで切り出した営業時間の文字", tag: "シートカット" },
]

const FAQS: FaqItem[] = [
  {
    id: "welcome",
    question: "本当に製作だけでも頼めますか？小さな注文でも大丈夫？",
    answer:
      "はい、製作のみのご依頼を歓迎しています。1枚のプレート看板、1本ののぼり、6文字のカルプ文字から承ります。当社は看板通販サインシティを運営しており、製作してお届けすること自体が本業です。",
  },
  {
    id: "included",
    question: "取り付けに必要なものは付いてきますか？",
    answer:
      "壁の素材に合わせたビス・アンカー・屋外用両面テープ、立体文字には原寸テンプレート、ウィンドウサインには水貼りキットを同梱します。写真付きの施工説明書もお付けしますので、ご注文時に壁の素材（コンクリート・サイディング・木・ガラスなど）をお知らせください。",
  },
  {
    id: "shipping",
    question: "送料はいくらですか？納期は？",
    answer:
      "送料は全国一律1,870円〜（サイズ・重量により変動。大型・長尺品は別途ご案内）です。納期はデータ確定後、プレート看板・幕・のぼりで5〜10営業日、立体文字で10〜14営業日、チャンネル文字で3〜5週間が目安です。",
  },
  {
    id: "contractor",
    question: "工務店に取り付けてもらう予定です。何を渡せばいいですか？",
    answer:
      "取付図面と施工説明書をデータでお渡しします。看板の重量・取付方法・必要な下地・電源の仕様が記載されているので、工務店さんにそのまま転送してください。工務店さんからの技術的な質問にも直接お答えします。",
  },
  {
    id: "oem",
    question: "看板業者ですが、製作外注として継続的に頼めますか？",
    answer:
      "はい。カルプ文字・ステンレス切文字・チャンネル文字・突き出し看板・プレート看板などの製作外注に対応しています。入稿データから製作し、御社の施工日に合わせて現場直送も可能です。価格表のご用意もありますので、お問い合わせの際に「同業者」とお書き添えください。",
  },
  {
    id: "diy-fail",
    question: "自分で取り付けて失敗しないか不安です。",
    answer:
      "のぼり・幕・スタンド看板・小さめのウィンドウサインは、どなたでも問題なく設置できます。プレート看板やカルプ文字は、原寸テンプレートで位置を出し、水平器で確認しながら2人で作業すれば大丈夫です。取り付け中に迷ったら、LINEで写真を送っていただければその場でアドバイスします。難しいと感じたら、後から施工だけ追加でご依頼いただくこともできます。",
  },
  {
    id: "switch",
    question: "やっぱり施工も頼みたくなったら？",
    answer:
      "製作のみでご注文後でも、施工の追加は可能です。全国の協力職人ネットワークで対応しますので、設置場所の住所と写真をお送りください。施工費（33,000円〜）を追加でご案内します。",
  },
]

export default function ProductionOnlyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: "看板の製作のみサービス",
          description: metadata.description ?? "",
          path: ROUTES.productionOnly,
          image: "/images/sign-types/channel-letter/make-letters.jpg",
        })}
      />
      <main>
        <PageHero
          eyebrow="PRODUCTION ONLY"
          title={"看板の製作のみ、大歓迎。\n金具と説明書付きで全国へ。"}
          lead="「取り付けは自分で」「工務店に頼む」「製作だけ外注したい」。どんな理由でも歓迎です。取付金具・原寸テンプレート・説明書を付けてお届けします。"
          intro="「取り付けは自分でやる」「内装の工務店に頼む」「同業者として製作だけ外注したい」。どんな理由でも、製作だけのご依頼を歓迎します。看板通販を20年以上運営してきた当社にとって、作ってお届けすることは本業そのものです。"
          breadcrumbs={[{ label: "製作のみのご依頼" }]}
          image={{ src: "/images/sign-types/channel-letter/make-letters.jpg", alt: "工場でチャンネル文字を製作している様子" }}
          badges={["1枚・1文字から製作OK", "取付金具・テンプレート・説明書付き", "送料 全国一律1,870円〜"]}
          facts={[
            { label: "カルプ文字 6文字", value: "39,160円〜" },
            { label: "店頭幕 W900×H1800", value: "10,010円〜" },
            { label: "突き出し看板 LED", value: "45,650円〜" },
          ]}
          primary={{ label: "製作のみで見積もりを依頼", href: contactHref({ choice: "製作のみ" }) }}
          location="production-only"
        />

        {/* こんな方に */}
        <section aria-labelledby="who-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="who-heading" eyebrow="FOR WHOM" title="こんなご依頼が増えています" lead="施工費を抑えたい方から、プロの製作外注まで。" />
            <div className="cards-2 mt-10 md:mt-12">
              {WHO.map((w) => (
                <PhotoCard key={w.title} image={w.img} title={w.title}>
                  {w.desc}
                </PhotoCard>
              ))}
            </div>
          </div>
        </section>

        {/* 同梱物 */}
        <section aria-labelledby="included-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div>
                <p className="eyebrow">INCLUDED</p>
                <h2 id="included-heading" className="mt-3 text-2xl font-black text-primary md:text-4xl"><Jp>箱を開けたら、取り付けられる。</Jp></h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  製作のみのご依頼でも、取り付けに必要なものは一式同梱してお届けします。ご注文時に壁の素材をお知らせいただければ、それに合った金具を選びます。
                </p>
                <ul className="mt-6 space-y-3">
                  {INCLUDED.map((i, n) => (
                    <li key={i.title} className="flex gap-3 rounded-2xl bg-card p-4 ring-1 ring-border">
                      <span className="w-7 shrink-0 text-lg font-black leading-6 text-accent">{String(n + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="font-bold text-primary">{i.title}</p>
                        <p className="mt-0.5 text-sm text-muted-foreground">{i.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {INCLUDED.map((i, n) => (
                  <div key={i.title} className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                    <Image src={i.img.src} alt={i.img.alt} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
                    <span className="absolute left-2 top-2 rounded-full bg-primary/85 px-2.5 py-1 text-[12px] font-bold text-primary-foreground">
                      {String(n + 1).padStart(2, "0")} {i.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 取付難易度 */}
        <section id="difficulty" aria-labelledby="difficulty-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading
              id="difficulty-heading"
              eyebrow="DIY GUIDE"
              title="看板の種類別・取り付けの難易度"
              lead="★1つなら道具なしでOK。★3つは施工のご依頼をおすすめします。"
            />
            <div className="mt-10 overflow-x-auto rounded-2xl bg-card ring-1 ring-border md:mt-12">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-5 py-4 font-bold">看板の種類</th>
                    <th className="px-5 py-4 font-bold">難易度</th>
                    <th className="px-5 py-4 font-bold">必要な道具</th>
                    <th className="px-5 py-4 font-bold">作業時間</th>
                    <th className="px-5 py-4 font-bold">ご自身での取付</th>
                  </tr>
                </thead>
                <tbody>
                  {DIFFICULTY.map((d) => (
                    <tr key={d.name} className="border-b border-border last:border-0">
                      <td className="px-5 py-4 font-bold text-primary">
                        <Link href={signTypePath(d.slug)} className="underline-offset-4 hover:underline">{d.name}</Link>
                      </td>
                      <td className="px-5 py-4 text-accent">{d.level}</td>
                      <td className="px-5 py-4 text-muted-foreground">{d.tools}</td>
                      <td className="px-5 py-4 text-muted-foreground">{d.time}</td>
                      <td className="px-5 py-4 font-bold text-primary">{d.diy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              ※取り付け中に迷ったら、LINEで写真を送ってください。その場でアドバイスします。難しければ、後から施工だけ追加でご依頼いただけます。
            </p>
          </div>
        </section>

        <PhotoCtaBand
          title="製作のみの概算も、写真と希望を送るだけ"
          subtitle="壁の素材と設置場所の写真があれば、取付金具の選定まで含めてご案内します。"
          location="production-only"
          choice="製作のみ"
        />

        {/* 価格例 */}
        <section aria-labelledby="examples-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="examples-heading" eyebrow="PRICE EXAMPLES" title="製作のみの価格例" lead="税込・取付金具込みの目安です。各看板のページでサイズ別の概算をシミュレーションできます。" />
            <div className="cards-2 mt-10 md:mt-12">
              {EXAMPLES.map((e) => (
                <Link key={e.name} href={signTypePath(e.slug)} className="group overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-shadow hover:shadow-lg">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image src={e.img} alt={e.name} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <p className="font-bold text-primary">{e.name}</p>
                    <p className="mt-2 text-2xl font-black text-primary">{e.price}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{e.note}</p>
                    <p className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                      概算シミュレーションへ <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 製作現場 */}
        <section aria-labelledby="factory-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="factory-heading" eyebrow="MAKING" title="製作の現場から" lead="立体文字の組み立てからLED配線、幕の印刷、フレームの溶接まで。" />
            <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 md:mt-12 md:gap-5">
              {GALLERY.map((g) => (
                <li key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover" />
                  <span className="absolute left-2 top-2 rounded-full bg-primary/85 px-2.5 py-1 text-[12px] font-bold text-primary-foreground">{g.tag}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl bg-secondary p-6 text-center">
              <p className="font-bold text-primary">取り付けもお任せいただけます</p>
              <p className="mt-1 text-sm text-muted-foreground">全国47都道府県、施工費33,000円〜。製作と施工をまとめると窓口がひとつで済みます。</p>
              <Link href={ROUTES.installation} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline">
                全国施工について <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <FaqSection items={FAQS} lead="製作のみのご依頼についてよく寄せられる質問にお答えします" />

        <PageCta
          title="製作のみのお見積もり、お気軽にどうぞ。"
          subtitle="看板の種類・サイズ・文言と、壁の素材がわかる写真をお送りください。取付金具の選定まで含めて翌営業日までにご案内します。同業者様・工務店様も歓迎です。"
          formLabel="製作のみで見積もりを依頼"
          location="production-only"
          choice="製作のみ"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

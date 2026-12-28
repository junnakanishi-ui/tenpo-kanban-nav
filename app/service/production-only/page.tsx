import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { EcBand } from "@/components/site/ec-band"
import { PageCta, PhotoCtaBand, contactHref } from "@/components/site/page-cta"
import { FaqSection, type FaqItem } from "@/components/site/faq-list"
import { SectionHeading } from "@/components/site/section-heading"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Band, MoreLink } from "@/components/service/blocks"
import { JsonLd, serviceLd } from "@/components/seo/json-ld"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, signTypePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { withCommonFaqs } from "@/data/common-faqs"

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
  { name: "プレート看板（〜幅120cm）", level: "★★☆", tools: "電動ドリル・水平器・脚立", time: "1時間前後", diy: "○ DIY経験があれば", slug: "plate-sign" },
  { name: "カルプ文字・アクリル看板", level: "★★☆", tools: "原寸テンプレート・ドリル・両面テープ", time: "1〜2時間", diy: "○ 2人作業がおすすめ", slug: "karup-letter" },
  { name: "ステンレス切文字", level: "★★☆", tools: "原寸テンプレート・ドリル・スタッド接着剤", time: "1〜2時間", diy: "○ 下地確認が必要", slug: "stainless-letter" },
  { name: "突き出し看板", level: "★★★", tools: "壁面アンカー・高所作業", time: "半日", diy: "△ 施工をおすすめ", slug: "projecting-sign" },
  { name: "チャンネル文字（LED）", level: "★★★", tools: "電気工事（電源接続）", time: "半日〜1日", diy: "△ 電気工事店と施工を", slug: "channel-letter" },
  { name: "自立看板", level: "★★★", tools: "基礎工事・重機", time: "2〜3日", diy: "△ 地元工務店か当社施工で", slug: "freestanding-sign" },
]

const EXAMPLES = [
  { name: "カルプ文字 英字6文字（高さ20cm・白）", price: "39,160円〜", note: "原寸テンプレート・両面テープ・ビス付き", slug: "karup-letter", img: "/images/sign-types/channel-letter/var-karup.jpg" },
  { name: "ステンレス切文字 英字6文字（高さ20cm・HL）", price: "46,860円〜", note: "原寸テンプレート・スタッドボルト付き", slug: "stainless-letter", img: "/images/sign-types/channel-letter/var-stainless.jpg" },
  { name: "突き出し看板 直径60cm LED（印刷込み）", price: "59,950円〜", note: "取付ブラケット・アンカー付き", slug: "projecting-sign", img: "/images/sign-types/projecting-sign/gallery-hair-cube.jpg" },
  { name: "店頭幕 横90×縦180cm（印刷込み）", price: "10,010円〜", note: "ハトメ・ロープ付き", slug: "storefront-banner", img: "/images/price-ranges/budget-small.jpg" },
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
          title={"看板の製作のみ、大歓迎。\n金具と説明書付きで全国へ。"}
          lead="「取り付けは自分で」「工務店に頼む」「製作だけ外注したい」。どんな理由でも歓迎です。取付金具・原寸テンプレート・説明書を付けてお届けします。"
          intro="「取り付けは自分でやる」「内装の工務店に頼む」「同業者として製作だけ外注したい」。どんな理由でも、製作だけのご依頼を歓迎します。看板通販を20年以上運営してきた当社にとって、作ってお届けすることは本業そのものです。"
          breadcrumbs={[{ label: "製作のみのご依頼" }]}
          image={{ src: "/images/sign-types/channel-letter/make-letters.jpg", alt: "工場でチャンネル文字を製作している様子" }}
          badges={["1枚・1文字から製作OK", "取付金具・テンプレート・説明書付き", "送料 全国一律1,870円〜"]}
          facts={[
            { label: "カルプ文字 6文字", value: "39,160円〜" },
            { label: "店頭幕 横90×縦180cm", value: "10,010円〜" },
            { label: "突き出し看板 LED", value: "45,650円〜" },
          ]}
          primary={{ label: "製作のみで見積もりを依頼", href: contactHref({ choice: "製作のみ" }) }}
          location="production-only"
        />

        {/* こんな方に */}
        <Band labelledBy="who-heading">
          <SectionHeading id="who-heading" title="看板だけの注文、こんな方が多いです" lead="取り付けの費用を抑えたいお店の方から、同じ看板の仕事をしている方まで。1枚からお受けします。" />
          <PhotoColumns cols={2} className="mt-8 md:mt-10" items={WHO.map((w) => ({ id: w.title, title: w.title, text: w.desc, image: w.img }))} />
        </Band>

        {/* 同梱物 */}
        <Band labelledBy="included-heading" tone="tint">
          <SectionHeading id="included-heading" title="箱を開けたら、そのまま取り付けられます" lead="取り付けに必要なものは、一緒に箱に入れてお届けします。注文のときに壁の材質を教えていただければ、合う金具をこちらで選びます。" />
          <PhotoColumns cols={2} className="mt-8 md:mt-10" items={INCLUDED.map((i) => ({ id: i.title, title: i.title, text: i.desc, image: i.img }))} />
        </Band>

        {/* 自分で付けられるか */}
        <Band id="difficulty" labelledBy="difficulty-heading">
          <SectionHeading id="difficulty-heading" title="この看板、自分で付けられる？" lead="星の数がむずかしさです。星1つなら、道具がなくても大丈夫。星3つの看板は、取り付けまで頼むのがおすすめです。" />
          <ul className="mt-8 divide-y divide-border border-y border-border md:mt-10">
            {DIFFICULTY.map((d) => (
              <li key={d.name}>
                <Link href={signTypePath(d.slug)} className="group grid gap-x-8 gap-y-1.5 py-5 md:grid-cols-[minmax(0,1.3fr)_7rem_minmax(0,1.5fr)_1.5rem] md:items-center">
                  <span className="text-[17px] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4 md:text-lg">
                    <Jp>{d.name}</Jp>
                  </span>
                  <span className="text-xl leading-none text-accent" aria-label={`むずかしさ 星${(d.level.match(/★/g) ?? []).length}つ（3つ中）`}>
                    {d.level}
                  </span>
                  <span className="block">
                    <span className="block text-[17px] font-bold leading-snug text-primary">{d.diy}</span>
                    <span className="mt-0.5 block text-[15px] leading-[1.7] text-foreground md:text-base">
                      {d.time}／{d.tools}
                    </span>
                  </span>
                  <ArrowRight className="hidden h-6 w-6 text-accent md:block" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base leading-[1.85] text-foreground">
            取り付けの途中でまよったら、LINEで写真を送ってください。その場でお答えします。むずかしければ、あとから取り付けだけ頼むこともできます。
          </p>
        </Band>

        <PhotoCtaBand
          title="製作のみの概算も、写真と希望を送るだけ"
          subtitle="壁の素材と設置場所の写真があれば、取付金具の選定まで含めてご案内します。"
          location="production-only"
          choice="製作のみ"
        />

        {/* 価格例 */}
        <Band labelledBy="examples-heading" tone="tint">
          <SectionHeading id="examples-heading" title="看板だけなら、このくらいの金額です" lead="税込で、取り付けの金具も含んだ目安です。それぞれのページで、大きさを変えて計算できます。" />
          <PhotoColumns
            cols={2}
            className="mt-8 md:mt-10"
            items={EXAMPLES.map((e) => ({ id: e.name, title: e.price, sub: e.name, text: e.note, image: { src: e.img, alt: e.name }, href: `${signTypePath(e.slug)}#estimate`, linkLabel: "大きさを変えて計算する" }))}
          />
        </Band>

        {/* 製作の様子 */}
        <Band labelledBy="factory-heading">
          <SectionHeading id="factory-heading" title="1枚ずつ、手をかけて作っています" lead="文字の組み立てからLEDの配線、幕の印刷、枠の溶接まで行います。" />
          <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:gap-5">
            {GALLERY.map((g) => (
              <li key={g.src} className="relative aspect-[3/2] overflow-hidden rounded-xl bg-muted md:rounded-2xl">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1280px) 600px, 48vw" className="object-cover" />
                <span className="absolute left-2 top-2 rounded-full bg-primary px-3 py-0.5 text-[15px] font-bold text-primary-foreground md:left-3 md:top-3 md:px-3.5 md:py-1">{g.tag}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-3xl bg-secondary p-6 md:mt-12 md:flex md:items-center md:justify-between md:gap-10 md:p-9">
            <div>
              <h2 className="text-xl font-black leading-snug text-primary md:text-2xl">取り付けも、まとめて頼めます</h2>
              <p className="mt-2 text-base leading-[1.8] text-foreground">全国47都道府県、取り付けの作業は33,000円〜。やりとりする相手は1つで済みます。</p>
            </div>
            <MoreLink href={ROUTES.installation} className="mt-3 shrink-0 md:mt-0">全国の取り付けについて</MoreLink>
          </div>
        </Band>

        <FaqSection items={withCommonFaqs(FAQS, ["design", "measure", "payment"])} title="看板だけのご注文、よくあるご質問" location="production-faq" className="bg-secondary" />
        <EcBand location="production-only" className="bg-background" />

        <PageCta
          title="製作のみのお見積もり、お気軽にどうぞ。"
          subtitle="看板の種類・サイズ・文言と、壁の素材がわかる写真をお送りください。取付金具の選定まで含めて翌営業日までにご案内します。同業者様・工務店様も歓迎です。"
          location="production-only"
          choice="製作のみ"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

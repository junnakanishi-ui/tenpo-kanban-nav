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
import { INSTALLATION_FEES } from "@/data/installation-fees"
import { AREAS, REGIONS } from "@/data/areas"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, areaPath, signTypePath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { PhotoCard } from "@/components/site/photo-card"

const ST = "/images/sign-types"

export const metadata: Metadata = pageMetadata({
  title: "看板の施工は全国どこでも対応｜施工費33,000円〜・現地調査無料・高所作業車・申請代行｜店舗看板ナビ",
  description:
    "看板の取り付け施工を47都道府県どこでも対応。施工費は職人1名33,000円〜（税込）、現地調査は基本無料、高所作業車・道路使用許可申請・撤去までワンストップ。写真を送るだけで製作費と施工費の概算をご案内。1990年設立・全国50拠点以上のグループネットワーク。",
  path: ROUTES.installation,
  image: "/images/sign-types/channel-letter/install-crane.jpg",
  imageAlt: "クレーン車を使って看板を取り付ける施工の様子",
})

const HOW = [
  {
    img: visual("install-reason-network"),
    title: "全国の協力職人ネットワーク",
    desc: "名古屋本社と東京・千葉・大阪・福岡・札幌の拠点、グループ全国50拠点以上のネットワークで、各地域の看板施工職人が現地へ伺います。離島・山間部もまずはご相談ください。",
  },
  {
    img: visual("install-reason-onestop"),
    title: "製作と施工をまとめて1社で",
    desc: "看板の製作から配送・施工日程の調整・完了報告まで、窓口は店舗看板ナビの担当者1人。製作会社と施工会社の間に立って調整する手間がありません。",
  },
  {
    img: visual("install-reason-photo"),
    title: "写真で現地調査、費用は事前に確定",
    desc: "スマホで撮った写真があれば、ほとんどのケースで現地調査なしに施工費まで概算できます。施工当日の追加費用が出ないよう、高所作業車や申請の要否も事前にご案内します。",
  },
]

const FEE_BY_TYPE = [
  { name: "プレート看板（壁面）", fee: "38,500円〜", note: "職人1名＋諸経費。W1800までの壁面取付", slug: "plate-sign" },
  { name: "ウィンドウサイン（貼り施工）", fee: "38,500円〜", note: "清掃・位置出し・水貼り。既存シート剥がしは別途", slug: "window-sign" },
  { name: "店頭幕・日よけ幕", fee: "38,500円〜", note: "ロープ・結束バンド固定。フック取付含む", slug: "storefront-banner" },
  { name: "カルプ文字・ステンレス切文字", fee: "38,500円〜", note: "原寸テンプレートで位置出し。6文字程度", slug: "karup-letter" },
  { name: "突き出し看板", fee: "38,500円〜", note: "2階以上は高所作業車（33,000円〜）が加算", slug: "projecting-sign" },
  { name: "チャンネル文字（LED）", fee: "66,000円〜", note: "職人2名＋配線。電源工事が必要な場合は別途", slug: "channel-letter" },
  { name: "自立看板・ポールサイン", fee: "55,000円〜／110,000円〜", note: "基礎工事込み。大型はクレーン手配", slug: "freestanding-sign" },
]

const FLOW = [
  { n: "01", title: "写真でご相談", desc: "設置場所の写真と、作りたい看板のイメージをLINEかフォームでお送りください。", img: { src: `${ST}/plate-sign/preparation/scene-03-design-memo.jpg`, alt: "店舗の写真と、作りたい看板のイメージを書いたメモ" } },
  { n: "02", title: "製作費＋施工費のお見積もり", desc: "翌営業日までに概算をご案内。高所作業車・申請・電源工事の要否もこの時点でお伝えします。", img: { src: `${ST}/plate-sign/flow/flow-02-estimate.jpg`, alt: "ノートパソコンで製作費と施工費の見積書を確認する様子" } },
  { n: "03", title: "デザイン確認・ご注文", desc: "設置場所の写真に看板を合成したイメージでデザインを確認。ご納得いただいてから製作に入ります。", img: { src: `${ST}/channel-letter/flow-ar.jpg`, alt: "タブレットで店舗に看板を合成した完成イメージを確認する様子" } },
  { n: "04", title: "施工日の調整", desc: "お店の定休日や営業時間に合わせて日程を調整。営業中の施工・早朝施工もご相談ください。", img: { src: `${ST}/storefront-banner/flow-check.jpg`, alt: "店舗の前で看板の取付位置と施工の段取りを確認するスタッフと店主" } },
  { n: "05", title: "施工（多くは半日〜1日）", desc: "地域の協力職人が伺い、取り付け・配線・清掃まで。施工後は写真で完了報告をお送りします。", img: { src: `${ST}/plate-sign/flow/flow-06-installation.jpg`, alt: "取り付けが完了した看板を見上げて確認する職人" } },
]

const OPTIONS = [
  { img: visual("install-option-highwork"), title: "高所作業車・足場", desc: "2階以上の突き出し看板や大型ファサードは高所作業車（33,000〜66,000円）を手配。足場が必要な場合も見積もりに含めます。" },
  { img: visual("install-option-permit"), title: "各種申請の代行", desc: "道路使用許可・屋外広告物許可・工作物確認申請の書類作成と提出を代行（33,000円〜）。要否の判断は無料です。" },
  { img: visual("install-option-electric"), title: "既存看板の撤去・電源工事", desc: "古い看板の撤去・処分（33,000円〜）、LED看板の電源工事（電気工事店を手配）まで一式で対応します。" },
]

const GALLERY = [
  { src: "/images/sign-types/freestanding-sign/const-crane.jpg", alt: "高所作業車のバケットからポール看板の枠を組み立てる施工", tag: "ポール看板" },
  { src: "/images/sign-types/channel-letter/install-highwork.jpg", alt: "高所作業車でチャンネル文字を取り付ける職人", tag: "高所作業車" },
  { src: "/images/sign-types/channel-letter/install-template.jpg", alt: "原寸テンプレートで文字の位置を出す作業", tag: "位置出し" },
  { src: "/images/sign-types/freestanding-sign/const-excavator.jpg", alt: "自立看板の基礎を重機で掘削する様子", tag: "基礎工事" },
  { src: "/images/sign-types/freestanding-sign/const-crane-shop.jpg", alt: "店舗前でクレーンを使い自立看板を建て込む様子", tag: "建て込み" },
  { src: "/images/sign-types/projecting-sign/install-scaffold.jpg", alt: "足場を組んで突き出し看板を取り付ける様子", tag: "突き出し看板" },
  { src: "/images/sign-types/window-sign/install-luce.jpg", alt: "大判のウィンドウシートを貼る職人", tag: "ウィンドウサイン" },
  { src: "/images/sign-types/channel-letter/install-anchor.jpg", alt: "壁面にアンカーを打って看板を固定する作業", tag: "アンカー固定" },
]

const FAQS: FaqItem[] = [
  {
    id: "area",
    question: "本当にどの地域でも来てもらえますか？",
    answer:
      "47都道府県すべてで施工実績があります。名古屋本社と東京・千葉・大阪・福岡・札幌の拠点に加え、グループ全国50拠点以上のネットワークと各地域の協力職人で対応します。離島や山間部は交通費・運搬費が別途かかる場合がありますので、まず住所と写真をお送りください。",
  },
  {
    id: "fee",
    question: "施工費はいくらですか？",
    answer:
      "職人1名で33,000円〜、諸経費5,500円〜が基本で、壁面のプレート看板やウィンドウサインなら38,500円〜が目安です。2階以上の高所は高所作業車（33,000〜66,000円）、自立看板は基礎工事費が加わります。写真をお送りいただければ、製作費と合わせて施工費まで事前に確定してご案内します。",
  },
  {
    id: "survey",
    question: "現地調査は必要ですか？費用は？",
    answer:
      "ほとんどのケースでは、スマホで撮った写真と幅・高さの目安で現地調査なしに施工できます。足場の要否や壁の下地確認が必要な大型看板・高所施工は現地調査に伺い、基本無料（足場や特殊な調査が必要な場合は16,500円〜）です。",
  },
  {
    id: "permit",
    question: "道路使用許可や広告物の申請も頼めますか？",
    answer:
      "はい。高所作業車を路上に停める場合の道路使用許可申請、自治体の屋外広告物許可申請、高さ4m超の自立看板の工作物確認申請まで、必要書類の作成・提出を代行します（33,000円〜）。申請の要否判断も無料で行います。",
  },
  {
    id: "business-hours",
    question: "営業中でも施工できますか？",
    answer:
      "可能です。お客様の出入りに支障が出ないよう、開店前の早朝や定休日に施工することが多いですが、営業中でも養生をして安全に作業します。飲食店の仕込み時間など、ご都合に合わせて日程を調整します。",
  },
  {
    id: "remove",
    question: "古い看板の撤去や処分もお願いできますか？",
    answer:
      "新しい看板の取り付けと同時に、既存看板の撤去・処分（33,000円〜）も承ります。撤去後の壁の補修や、下地の状態確認もあわせて行いますので、写真で現状をお知らせください。",
  },
  {
    id: "warranty",
    question: "取り付け後に不具合があったら？",
    answer:
      "施工後は完了写真で仕上がりをご確認いただきます。取り付けの不具合（緩み・傾きなど）は無償で手直しに伺います。LEDの不点灯などの製品不良も、保証期間内は無償対応です。詳しい保証内容はお見積もり時にご案内します。",
  },
  {
    id: "only-install",
    question: "看板はすでに持っています。取り付けだけ頼めますか？",
    answer:
      "お持ちの看板や他社製の看板の取り付けのみも承ります。看板の写真・サイズ・重量と設置場所の写真をお送りください。取付金具や下地の状況を確認して、施工費をご案内します。",
  },
]

export default function InstallationPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <JsonLd
        data={serviceLd({
          name: "看板の全国施工サービス",
          description: metadata.description ?? "",
          path: ROUTES.installation,
          image: "/images/sign-types/channel-letter/install-crane.jpg",
        })}
      />
      <main>
        <PageHero
          eyebrow="NATIONWIDE INSTALLATION"
          title={"看板の施工、全国どこでも。\n製作から取り付けまで、窓口はひとつ。"}
          lead="北海道から沖縄まで、47都道府県の看板施工に対応しています。壁面のプレート看板からチャンネル文字、高所の突き出し看板、基礎工事が必要な自立看板まで。写真を送っていただければ、製作費と施工費をまとめて事前にご案内します。"
          breadcrumbs={[{ label: "全国施工" }]}
          image={{ src: "/images/sign-types/channel-letter/install-crane.jpg", alt: "クレーン車を使って看板を取り付ける施工の様子" }}
          facts={[
            { label: "施工費", value: "33,000円〜（税込）" },
            { label: "対応エリア", value: "全国47都道府県" },
            { label: "現地調査", value: "基本無料" },
          ]}
          primary={{ label: "施工込みで見積もりを依頼", href: contactHref({ choice: "製作＋施工" }) }}
          location="installation"
        />

        {/* しくみ */}
        <section aria-labelledby="how-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading
              id="how-heading"
              eyebrow="HOW IT WORKS"
              title="全国施工ができる理由"
              lead="1990年設立・看板通販サインシティを運営する株式会社トレードが、製作と施工をまとめて引き受けます。"
            />
            <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
              {HOW.map((h, i) => (
                <PhotoCard
                  key={h.title}
                  image={h.img}
                  title={h.title}
                  badge={`REASON ${String(i + 1).padStart(2, "0")}`}
                  sizes="(min-width: 768px) 33vw, 100vw"
                >
                  {h.desc}
                </PhotoCard>
              ))}
            </div>
          </div>
        </section>

        {/* 施工費 */}
        <section id="fees" aria-labelledby="fees-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading
              id="fees-heading"
              eyebrow="INSTALLATION FEES"
              title="施工費の目安"
              lead="税込の目安です。写真をお送りいただければ、追加費用の有無を含めて事前に確定します。"
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
              {INSTALLATION_FEES.map((f) => (
                <div key={f.label} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                  <p className="text-xs font-bold text-muted-foreground">{f.label}</p>
                  <p className="mt-1 text-xl font-black text-primary">{f.value}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-14 text-center text-xl font-black text-primary md:text-2xl">看板の種類別・施工費の目安</h3>
            <div className="mt-6 overflow-x-auto rounded-2xl bg-card ring-1 ring-border">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-5 py-4 font-bold">看板の種類</th>
                    <th className="px-5 py-4 font-bold">施工費（税込）</th>
                    <th className="px-5 py-4 font-bold">内容・備考</th>
                    <th className="px-5 py-4 font-bold"></th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_BY_TYPE.map((r) => (
                    <tr key={r.name} className="border-b border-border last:border-0">
                      <td className="px-5 py-4 font-bold text-primary">{r.name}</td>
                      <td className="px-5 py-4 font-black text-primary">{r.fee}</td>
                      <td className="px-5 py-4 text-muted-foreground">{r.note}</td>
                      <td className="px-5 py-4 text-right">
                        <Link href={signTypePath(r.slug)} className="whitespace-nowrap text-xs font-bold text-primary underline-offset-4 hover:underline">
                          製作費を見る →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              ※職人1名・半日〜1日の作業を想定した目安です。複数の看板を同時に施工すると、施工費は1回分にまとまります。※電源工事が必要な場合は電気工事店の手配を含めてお見積もりします。
            </p>
          </div>
        </section>

        <PhotoCtaBand
          title="設置場所の写真を送るだけで、施工費まで含めた概算をお出しします"
          subtitle="高所作業車や申請の要否もこの時点でお伝えするので、当日の追加費用がありません。"
          location="installation"
          choice="製作＋施工"
        />

        {/* 流れ */}
        <section aria-labelledby="flow-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="flow-heading" eyebrow="FLOW" title="施工までの流れ" lead="ご相談から施工完了まで、最短2〜3週間。オープン日が決まっている場合はお早めにご相談ください。" />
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
            <div className="mt-6 text-center">
              <Link href={ROUTES.flow} className="text-sm font-bold text-primary underline-offset-4 hover:underline">
                ご依頼の流れをくわしく見る →
              </Link>
            </div>
          </div>
        </section>

        {/* 施工ギャラリー */}
        <section aria-labelledby="gallery-heading" className="bg-muted/50">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <SectionHeading id="gallery-heading" eyebrow="WORKS" title="施工の現場から" lead="高所作業車・クレーン・基礎工事。どんな現場でも、安全第一で確実に取り付けます。" />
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

        {/* 対応エリア + 付帯 */}
        <section aria-labelledby="area-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <p className="text-sm font-bold tracking-widest text-accent">AREA</p>
                <h2 id="area-heading" className="mt-3 text-2xl font-black text-primary md:text-3xl">対応エリア：全国47都道府県</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  名古屋本社・東京・千葉・大阪・福岡・札幌の拠点と、グループ全国50拠点以上のネットワークで対応します。
                </p>
                <dl className="mt-6 space-y-3">
                  {REGIONS.map((r) => (
                    <div key={r} className="rounded-2xl bg-card p-4 ring-1 ring-border">
                      <dt className="text-sm font-bold text-primary">{r}</dt>
                      <dd className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                        {AREAS.filter((a) => a.region === r).map((a) => (
                          <Link key={a.slug} href={areaPath(a.slug)} className="text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
                            {a.short}
                          </Link>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-xs text-muted-foreground">※離島・一部山間部は交通費・運搬費が別途かかる場合があります。都道府県名をクリックすると、地域ごとの対応内容をご覧いただけます。</p>
              </div>
              <div>
                <p className="text-sm font-bold tracking-widest text-accent">OPTIONS</p>
                <h2 className="mt-3 text-2xl font-black text-primary md:text-3xl">高所・申請・撤去もまとめて</h2>
                <ul className="mt-6 space-y-4">
                  {OPTIONS.map((o) => (
                    <li key={o.title} className="flex items-start gap-4 rounded-2xl bg-card p-3 ring-1 ring-border sm:p-4">
                      <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40">
                        <Image src={o.img.src} alt={o.img.alt} fill sizes="160px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-primary">{o.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{o.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl bg-secondary p-5">
                  <p className="text-sm font-bold text-primary">ご自身で取り付けたい方へ</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    製作のみのご依頼も大歓迎です。取付金具・原寸テンプレート・施工説明書を同梱してお届けします。
                  </p>
                  <Link href={ROUTES.productionOnly} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline">
                    製作のみのご依頼について <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FaqSection items={FAQS} lead="全国施工についてよく寄せられる質問にお答えします" />

        <PageCta
          title="施工込みの概算、写真を送るだけでお出しします。"
          subtitle="設置場所の写真と、作りたい看板のイメージ（種類・サイズ・文言）をお送りください。製作費と施工費をまとめて翌営業日までにご案内します。"
          formLabel="施工込みで見積もりを依頼"
          location="installation"
          choice="製作＋施工"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { visual } from "@/lib/visual"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { SectionHeading } from "@/components/site/section-heading"
import { CtaLink } from "@/components/site/cta-link"
import { TelLink } from "@/components/site/tel-link"
import { Jp } from "@/components/site/jp"
import { contactHref } from "@/lib/contact-href"

const SCENES = [
  {
    id: "indoor",
    image: { src: "/images/sign-types/plate-sign/construction/scene-01-indoor-solo.jpg", alt: "サロンの店内で、小さな看板を両面テープで貼り付けるスタッフ" },
    badge: "自分でできる",
    title: "店内に、両面テープで",
    text: "サロンの店内サインやオフィスの社名プレートなど、600×450mmくらいまでなら強い両面テープで1人で付けられます。",
  },
  {
    id: "outdoor-low",
    image: visual("lp-plate-diy-outdoor-pair"),
    badge: "自分でできる",
    title: "手の届く外壁に、2人で",
    text: "1200×600mmくらいまでで、高さ2mほどの場所なら、1人が支えて1人が電動ドリルでビスを留めるだけです。",
  },
  {
    id: "large",
    image: visual("lp-plate-diy-large-team"),
    badge: "人数がいればできる",
    title: "大きめの看板を、3人で",
    text: "1820×910mmくらいまでは、持つ人と留める人で役割を分けましょう。3人いれば付けられます。",
  },
  {
    id: "high",
    image: { src: "/images/sign-types/plate-sign/construction/scene-04-high-pro.jpg", alt: "高所作業車から、職人が照明付きの看板を取り付ける様子" },
    badge: "お任せください",
    title: "2階以上・照明つき・大型",
    text: "高い場所や、照明・電気工事がからむ看板は、落下や漏電の心配があります。取り付けまでお任せください。",
  },
]

const TRUST_ITEMS = [
  { title: "全国対応", label: "北海道〜沖縄" },
  { title: "大手実績多数", label: "有名チェーン店の看板も担当" },
  { title: "比較見積無料", label: "製作のみ/製作+施工どちらも" },
]

export default function ConstructionSection() {
  const drillPhoto = visual("lp-plate-drill-hole")
  const supportPhoto = visual("lp-plate-fullsupport")
  return (
    <section id="construction" aria-labelledby="construction-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="construction-heading"
          title="自分で付けられそうなら、製作だけでもOK"
          lead="穴あけ加工までしてお届けするので、届いたら電動ドリルで壁に留めるだけ。下の写真を見て「これならできそう」と思えたら、製作のみのご依頼で十分です。"
        />
        <PhotoColumns cols={2} className="mt-8 md:mt-10" items={SCENES} />

        <div className="mt-12 overflow-hidden rounded-3xl bg-card ring-1 ring-border md:mt-16 md:grid md:grid-cols-12 md:items-center">
          <div className="relative aspect-[16/10] bg-muted md:col-span-5 md:aspect-auto md:h-full md:min-h-[280px]">
            <Image src={drillPhoto.src} alt={drillPhoto.alt} fill sizes="(min-width: 1280px) 500px, (min-width: 768px) 42vw, 94vw" className="object-cover" />
          </div>
          <div className="p-6 md:col-span-7 md:p-10">
            <h3 className="text-xl font-black leading-snug text-primary md:text-2xl">
              <Jp>「穴あけ加工」で、取り付けがもっと楽に</Jp>
            </h3>
            <p className="mt-3 text-base leading-[1.85] text-foreground">
              看板の四隅などに、ビスを通す穴を先に開けてお届けします。届いたら、穴に合わせて壁に留めるだけ。位置を測る手間もありません。
            </p>
            <p className="mt-4 text-lg font-black text-primary">穴あけ加工　+800円</p>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl bg-primary text-primary-foreground md:mt-8 lg:grid lg:grid-cols-12">
          <div className="relative aspect-[16/10] bg-muted lg:order-2 lg:col-span-5 lg:aspect-auto lg:min-h-full">
            <Image src={supportPhoto.src} alt={supportPhoto.alt} fill sizes="(min-width: 1024px) 42vw, 94vw" className="object-cover" />
          </div>
          <div className="px-6 py-9 md:px-10 md:py-12 lg:col-span-7">
            <h3 className="text-[1.375rem] font-black leading-snug md:text-[1.75rem]">
              <Jp>難しそうなら、取り付けまでお任せください</Jp>
            </h3>
            <p className="mt-3 text-base leading-[1.85] text-primary-foreground/95">
              落下や電気工事の心配があるところは、プロに任せるのが安心です。全国どこでも伺い、誰もが知る大手チェーン店の看板も手掛けています。
            </p>
            <dl className="mt-6 divide-y divide-white/20 border-y border-white/20">
              {TRUST_ITEMS.map((item) => (
                <div key={item.title} className="flex flex-wrap items-baseline gap-x-5 gap-y-0.5 py-3.5">
                  <dt className="text-lg font-black text-accent sm:w-32">{item.title}</dt>
                  <dd className="text-base text-primary-foreground/95">{item.label}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CtaLink
                href={contactHref({ st: "プレート看板", choice: "製作＋施工" })}
                location="lp-install:plate-sign"
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                取り付け込みで相談する
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
              </CtaLink>
              <TelLink
                location="lp-install:plate-sign"
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full border-2 border-white/70 px-6 text-base font-bold text-primary-foreground transition-colors hover:bg-white/10"
              >
                電話で相談する
              </TelLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

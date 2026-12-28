import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import type { GuideArticle, GuideServiceLink } from "@/data/guides/types"
import { getPriceRow } from "@/data/price-guide"
import { signTypes } from "@/data/signTypes"
import { industries } from "@/data/industries"
import { ROUTES, guidePath, industryPath, signTypePath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

type Props = {
  related: NonNullable<GuideArticle["related"]>
  relatedArticles: GuideArticle[]
  /** 同じページで既に使っている写真（サービスの写真で重複させない） */
  avoidImages?: string[]
}

type Img = { src: string; alt: string }

const ST = "/images/sign-types"

/** サービスページごとの写真（先頭が第一候補。ページ内で使用済みなら次の候補） */
const SERVICE_IMAGES: Record<string, Img[]> = {
  [ROUTES.productionOnly]: [
    { src: `${ST}/plate-sign/flow/flow-product-05-delivery.jpg`, alt: "梱包した看板を配達員が店主に手渡している様子" },
    { src: `${ST}/storefront-banner/whatis-unbox.jpg`, alt: "届いた段ボールから店頭幕を取り出す手元" },
  ],
  [ROUTES.design]: [
    { src: `${ST}/plate-sign/flow/flow-04-design.jpg`, alt: "デザイナーがデュアルモニターで看板のデータを作成している様子" },
    { src: `${ST}/channel-letter/flow-ar.jpg`, alt: "タブレットで看板の完成イメージを確認している様子" },
  ],
  [ROUTES.photoConsult]: [
    { src: "/images/hero/hero-photo-consult.jpg", alt: "ノートパソコンと店舗写真のプリントを前に看板を相談している手元" },
    { src: `${ST}/plate-sign/preparation/scene-01-photo-place.jpg`, alt: "スマートフォンで店舗の外観を撮影する手元" },
  ],
  [ROUTES.repair]: [
    { src: `${ST}/channel-letter/make-wiring.jpg`, alt: "ヘルメットをかぶった職人が壁面の立体文字のLED配線を作業している様子" },
    { src: `${ST}/plate-sign/construction/scene-04-high-pro.jpg`, alt: "高所作業車に乗った職人が店舗の電飾看板を作業している様子" },
  ],
  [ROUTES.installation]: [
    { src: `${ST}/storefront-banner/whatis-install.jpg`, alt: "脚立に乗った2人の職人が食堂の店頭幕を取り付けている様子" },
    { src: `${ST}/channel-letter/install-template.jpg`, alt: "原寸テンプレートを壁に貼って立体文字の取付位置を決めている様子" },
  ],
  [ROUTES.price]: [
    { src: `${ST}/plate-sign/flow/flow-02-estimate.jpg`, alt: "ノートパソコンで看板の見積書を確認する男性" },
    { src: `${ST}/window-sign/flow-consult.jpg`, alt: "店主とスタッフがタブレットで看板のサイズと見積もりを検討している様子" },
  ],
  [ROUTES.inspection]: [
    { src: `${ST}/projecting-sign/install-scaffold.jpg`, alt: "足場を組んで店舗の看板の取付部を確認している様子" },
    { src: `${ST}/channel-letter/install-highwork.jpg`, alt: "高所作業車で壁面の看板を点検している様子" },
  ],
  [ROUTES.removal]: [
    { src: `${ST}/channel-letter/install-crane.jpg`, alt: "クレーン付きの高所作業車で壁面の看板を作業している様子" },
    { src: `${ST}/projecting-sign/install-highwork.jpg`, alt: "歩道に高所作業車を停めて突き出し看板を取り外す作業" },
  ],
  [ROUTES.flow]: [
    { src: `${ST}/storefront-banner/consult.jpg`, alt: "デザイン案のプリントを見ながら看板の打ち合わせをする2人" },
    { src: `${ST}/storefront-banner/flow-check.jpg`, alt: "スタッフと店主が店舗の前で看板の取り付け位置を確認している様子" },
  ],
  [ROUTES.diagnosis]: [
    { src: `${ST}/plate-sign/flow/flow-01-inquiry.jpg`, alt: "スマートフォンのチャットで看板の相談をしている手元" },
    { src: `${ST}/plate-sign/preparation/scene-02-size-measure.jpg`, alt: "メジャーで看板を付ける壁の幅を測る男性" },
  ],
  [ROUTES.company]: [
    { src: `${ST}/plate-sign/flow/flow-05-production.jpg`, alt: "看板工場でUVプリンターを使ってプレート看板を出力するスタッフ" },
    { src: `${ST}/plate-sign/flow/flow-06-installation.jpg`, alt: "取り付けが完了した店舗の看板を見上げて確認する2人の職人" },
  ],
}

const DEFAULT_SERVICE_IMAGES: Img[] = [
  { src: "/images/hero/hero-photo-consult.jpg", alt: "ノートパソコンと店舗写真のプリントを前に看板を相談している手元" },
  { src: `${ST}/storefront-banner/consult.jpg`, alt: "デザイン案のプリントを見ながら看板の打ち合わせをする2人" },
]

export function RelatedSignTypes({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => signTypes.find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => Boolean(t))
  if (items.length === 0) return null
  return (
    <section aria-labelledby="related-signs" className="mt-16">
      <h2 id="related-signs" className="text-[1.375rem] font-black text-primary md:text-[1.625rem]">
        <Jp>この記事に関連する看板の種類</Jp>
      </h2>
      <p className="mt-2 text-base leading-[1.8] text-foreground">価格の目安・つくり・大きさの選び方を、写真つきで見られます。</p>
      <ul className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2">
        {items.map((t) => (
          <li key={t.slug}>
            <Link href={signTypePath(t.slug)} className="group block">
              <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
                <Image src={t.img} alt={t.alt} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="mt-3 flex items-center gap-1.5 text-lg font-black text-primary group-hover:underline group-hover:underline-offset-4">
                {t.name}
                <ArrowRight className="h-[18px] w-[18px] shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="mt-0.5 block text-lg font-black text-primary">{getPriceRow(t.slug)?.from}</span>
              <span className="mt-1 block text-[15px] leading-[1.75] text-foreground md:text-base">{t.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedIndustries({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => industries.find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => Boolean(t))
  if (items.length === 0) return null
  return (
    <section aria-labelledby="related-industries" className="mt-16">
      <h2 id="related-industries" className="text-[1.375rem] font-black text-primary md:text-[1.625rem]">
        <Jp>業種別の看板ガイド</Jp>
      </h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.slug}>
            <Link href={industryPath(i.slug)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-card px-5 text-base font-bold text-primary ring-1 ring-border hover:bg-secondary">
              {i.name}の看板
              <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedServices({ services, avoidImages = [] }: { services: GuideServiceLink[]; avoidImages?: string[] }) {
  if (services.length === 0) return null
  const used = new Set(avoidImages)
  const items = services.map((s) => {
    const candidates = SERVICE_IMAGES[s.href.split(/[?#]/)[0]] ?? DEFAULT_SERVICE_IMAGES
    const img = candidates.find((c) => !used.has(c.src)) ?? candidates[0]
    used.add(img.src)
    return { ...s, img }
  })
  return (
    <section aria-labelledby="related-services" className="mt-16">
      <h2 id="related-services" className="text-[1.375rem] font-black text-primary md:text-[1.625rem]">
        <Jp>関連するサービス</Jp>
      </h2>
      <ul className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2">
        {items.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="group block">
              <span className="relative block aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
                <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 94vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="mt-3 flex items-center gap-1.5 text-lg font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4">
                <Jp>{s.label}</Jp>
                <ArrowRight className="h-[18px] w-[18px] shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="mt-1 block text-[15px] leading-[1.75] text-foreground md:text-base">{s.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedGuides({ articles }: { articles: GuideArticle[] }) {
  if (articles.length === 0) return null
  return (
    <section aria-labelledby="related-guides" className="mt-16">
      <h2 id="related-guides" className="text-[1.375rem] font-black text-primary md:text-[1.625rem]">
        <Jp>あわせて読みたい記事</Jp>
      </h2>
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={guidePath(a.slug)} className="group flex items-center gap-4 py-5 md:gap-6">
              <span className="relative block aspect-[4/3] w-[7.5rem] shrink-0 overflow-hidden rounded-xl bg-muted sm:w-52">
                <Image src={a.hero.src} alt={a.hero.alt} fill sizes="(min-width: 640px) 208px, 120px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-black leading-[1.55] text-primary group-hover:underline group-hover:underline-offset-4 md:text-xl">
                  <Jp>{a.title.split("｜")[0]}</Jp>
                </span>
                <span className="mt-1 block text-[15px] leading-[1.7] text-foreground md:text-base">
                  <Jp>{a.title.split("｜")[1] ?? a.summary[0] ?? a.description}</Jp>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedSection({ related, relatedArticles, avoidImages }: Props) {
  return (
    <>
      {related.signTypes && <RelatedSignTypes slugs={related.signTypes} />}
      {related.services && <RelatedServices services={related.services} avoidImages={avoidImages} />}
      {related.industries && <RelatedIndustries slugs={related.industries} />}
      <RelatedGuides articles={relatedArticles} />
    </>
  )
}

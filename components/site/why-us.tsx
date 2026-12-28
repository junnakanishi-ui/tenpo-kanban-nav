import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { visual, type VisualSlotId } from "@/lib/visual"
import { ROUTES } from "@/lib/routes"
import { Jp } from "@/components/site/jp"
import { SplitSection } from "@/components/site/section-heading"

const reasons: { img: VisualSlotId; title: string; desc: string }[] = [
  {
    img: "home-why-compare",
    title: "12種類の中から、合うものだけを",
    desc: "売りたい看板が先に決まっていないので、業種と場所に合うものを選んでご提案できます。小さな看板で足りるときは、そうお伝えします。",
  },
  {
    img: "home-why-beginner",
    title: "はじめての方に、ふつうの言葉で",
    desc: "専門用語はできるだけ使いません。電話でもLINEでもメールでも、やりやすい方法でどうぞ。",
  },
  {
    img: "home-why-estimate",
    title: "頼む前に、だいたいの金額がわかる",
    desc: "このサイトの試算と診断で、相談する前におおよその値段をつかめます。",
  },
  {
    img: "home-why-national",
    title: "北海道から沖縄まで、取り付けに伺う",
    desc: "名古屋・東京・千葉・大阪・福岡・札幌の拠点と、グループの全国50拠点以上のネットワークで対応します。",
  },
]

/** 選ばれる理由と、運営会社の紹介 */
export function WhyUs() {
  return (
    <section aria-labelledby="why-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SplitSection
          id="why-heading"
          title="1990年から、看板ひとすじの会社が作っています"
          lead="店舗看板ナビは、看板通販サインシティを運営する株式会社トレード（東証上場グリーンクロスグループ）のサイトです。"
          aside={
            <Link href={ROUTES.company} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
              どんな会社か見る
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        >
          <ul className="space-y-8 md:space-y-10">
            {reasons.map((r) => {
              const img = visual(r.img)
              return (
                <li key={r.title} className="grid items-center gap-4 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:gap-8">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted sm:aspect-[4/3]">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 272px, 94vw" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-[1.25rem] font-black leading-snug text-primary md:text-2xl">
                      <Jp>{r.title}</Jp>
                    </h3>
                    <p className="mt-2 text-base leading-[1.85] text-foreground md:mt-3">{r.desc}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </SplitSection>
      </div>
    </section>
  )
}

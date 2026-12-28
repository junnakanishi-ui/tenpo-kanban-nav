import type { Metadata } from "next"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { SplitSection } from "@/components/site/section-heading"
import { Band } from "@/components/service/blocks"
import { AREAS, REGIONS, REGION_NOTES } from "@/data/areas"
import { REGION_VISUAL_SLOTS } from "@/data/area-region-visuals"
import { COMPANY_LOCATIONS } from "@/data/company"
import { pageMetadata } from "@/lib/seo"
import { ROUTES, areaPath } from "@/lib/routes"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"

export const metadata: Metadata = pageMetadata({
  title: "看板の製作・施工・撤去の対応エリア｜全国47都道府県｜店舗看板ナビ",
  description:
    "店舗看板の製作・取り付け施工・点検・撤去は、北海道から沖縄まで全国47都道府県に対応。名古屋本社と東京・千葉・大阪・福岡・札幌の拠点、グループ全国50拠点以上のネットワークと地域の協力職人が伺います。都道府県ごとの対応内容と気候に合わせた看板づくりの注意点をご案内。",
  path: ROUTES.area,
})

export default function AreaHubPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero
          title={"看板の製作・施工・撤去。\n全国47都道府県に対応。"}
          lead="製作のみなら全国へ発送。施工・点検・撤去は、地域の協力職人が伺います。都道府県を選ぶと、その地域での対応内容がわかります。"
          intro="製作のみなら全国へ発送、施工・点検・撤去は地域の協力職人が伺います。窓口は名古屋本社と東京・千葉・大阪・福岡・札幌の各拠点。都道府県を選ぶと、その地域での対応内容と気候に合わせた看板づくりの注意点をご覧いただけます。"
          breadcrumbs={[{ label: "対応エリア" }]}
          image={visual("area-hub-hero")}
          primary={{ label: "写真を送って見積もりを依頼", href: ROUTES.contact }}
          tertiary={{ label: "全国施工について", href: ROUTES.installation }}
          location="area-hub"
        />

        {REGIONS.map((r, i) => {
          const photo = visual(REGION_VISUAL_SLOTS[r])
          return (
            <section key={r} aria-labelledby={`region-${i}`} className={i % 2 === 0 ? "bg-background" : "bg-secondary"}>
              <div className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-20">
                <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-12">
                  <div className={`relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted md:rounded-3xl lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 94vw" className="object-cover" />
                  </div>
                  <div className="lg:col-span-6">
                    <h2 id={`region-${i}`} className="text-[1.625rem] font-black leading-[1.4] text-primary md:text-[2rem]">
                      <Jp>{r}</Jp>
                    </h2>
                    <p className="mt-2 text-base font-bold leading-[1.7] text-accent">{REGION_NOTES[r].climate}</p>
                    <p className="mt-2 text-base leading-[1.85] text-foreground">{REGION_NOTES[r].advice}</p>
                    <ul className="mt-5 grid gap-x-8 border-t border-border sm:grid-cols-2">
                      {AREAS.filter((a) => a.region === r).map((a) => (
                        <li key={a.slug} className="border-b border-border">
                          <Link href={areaPath(a.slug)} className="group flex min-h-14 items-center justify-between gap-3 py-2.5">
                            <span>
                              <span className="block text-[17px] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4">{a.name}</span>
                              <span className="block text-[15px] leading-[1.6] text-foreground">{a.cities.slice(0, 3).join("・")}</span>
                            </span>
                            <ArrowRight className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )
        })}

        <Band labelledBy="bases-heading" tone={REGIONS.length % 2 === 0 ? "plain" : "tint"}>
          <SplitSection id="bases-heading" title="ご相談の窓口になる、自社の拠点" lead="ここに無い地域にも、グループ全国50拠点以上のネットワークと、各地の取り付け職人が伺います。">
            <dl className="divide-y divide-border border-y border-border">
              {COMPANY_LOCATIONS.map((l) => (
                <div key={l.name} className="grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline">
                  <dt className="text-[17px] font-black text-primary">{l.name}</dt>
                  <dd className="text-base leading-[1.7] text-foreground">
                    〒{l.zip}　{l.address}
                  </dd>
                </div>
              ))}
            </dl>
          </SplitSection>
        </Band>

        <PageCta
          title="お店の住所と写真を送るだけで、施工込みの概算をお出しします。"
          subtitle="製作のみのご依頼も大歓迎。全国どこでも、同じ価格・同じ品質でご案内します。"
          location="area-hub"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import { PageHero } from "@/components/site/page-hero"
import { PageCta } from "@/components/site/page-cta"
import { SectionHeading } from "@/components/sign-type-lp/generic/section-heading"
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
          eyebrow="SERVICE AREA"
          title={"看板の製作・施工・撤去。\n全国47都道府県に対応。"}
          lead="製作のみなら全国へ発送。施工・点検・撤去は、地域の協力職人が伺います。都道府県を選ぶと、その地域での対応内容がわかります。"
          intro="製作のみなら全国へ発送、施工・点検・撤去は地域の協力職人が伺います。窓口は名古屋本社と東京・千葉・大阪・福岡・札幌の各拠点。都道府県を選ぶと、その地域での対応内容と気候に合わせた看板づくりの注意点をご覧いただけます。"
          breadcrumbs={[{ label: "対応エリア" }]}
          image={visual("area-hub-hero")}
          primary={{ label: "写真を送って見積もりを依頼", href: ROUTES.contact }}
          tertiary={{ label: "全国施工について", href: ROUTES.installation }}
          location="area-hub"
        />

        <section aria-labelledby="bases-heading" className="bg-background">
          <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
            <SectionHeading id="bases-heading" eyebrow="BASES" title="自社拠点" lead="各拠点が窓口となり、グループ全国50拠点以上のネットワークと協力職人で全国をカバーします。" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COMPANY_LOCATIONS.map((l) => (
                <li key={l.name} className="rounded-2xl border-l-4 border-accent bg-card p-5 ring-1 ring-border">
                  <p className="font-black text-primary">{l.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">〒{l.zip} {l.address}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {REGIONS.map((r, i) => {
          const photo = visual(REGION_VISUAL_SLOTS[r])
          return (
            <section key={r} aria-labelledby={`region-${i}`} className={i % 2 === 0 ? "bg-muted/50" : "bg-background"}>
              <div className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-16">
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <h2 id={`region-${i}`} className="text-2xl font-black text-primary md:text-3xl">
                      <Jp>{r}</Jp>
                    </h2>
                    <p className="mt-2 text-sm font-bold text-accent">気候：{REGION_NOTES[r].climate}</p>
                    <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-2xl bg-muted ring-1 ring-border lg:aspect-[4/3]">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                    </div>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-sm leading-relaxed text-muted-foreground">{REGION_NOTES[r].advice}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {AREAS.filter((a) => a.region === r).map((a) => (
                        <li key={a.slug}>
                          <Link href={areaPath(a.slug)} className="flex h-full items-center justify-between rounded-2xl bg-card px-5 py-4 ring-1 ring-border transition-colors hover:bg-secondary">
                            <div>
                              <p className="font-black text-primary">{a.name}</p>
                              <p className="mt-0.5 text-xs text-muted-foreground">{a.cities.slice(0, 3).join("・")} ほか</p>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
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

        <PageCta
          title="お店の住所と写真を送るだけで、施工込みの概算をお出しします。"
          subtitle="製作のみのご依頼も大歓迎。全国どこでも、同じ価格・同じ品質でご案内します。"
          location="area-hub"
        />
        <ContactChannels />
      </main>
      <SiteFooter />
    </div>
  )
}

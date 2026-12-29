import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ContactChannels } from "@/components/site/contact-channels"
import {
  COMPANY_HISTORY,
  COMPANY_INFO,
  COMPANY_LOCATIONS,
  GROUP_SITES,
  RELATED_SITES,
} from "@/data/company"
import { pageMetadata } from "@/lib/seo"
import { visual } from "@/lib/visual"
import { Jp } from "@/components/site/jp"
import { SectionHeading, SplitSection } from "@/components/site/section-heading"
import { PageHero } from "@/components/site/page-hero"
import { PhotoColumns } from "@/components/sign-type-lp/blocks"
import { Band } from "@/components/service/blocks"

const STRENGTHS = [
  {
    img: visual("company-about-history"),
    title: "30年以上の看板専門実績",
    desc: "1990年の設立以来、サイン業界に特化。看板通販サインシティでは数百種類の看板を取り扱い、累計実績を重ねてきました。",
  },
  {
    img: visual("company-about-onestop"),
    title: "デザイン〜製作〜施工までワンストップ",
    desc: "看板の企画・デザイン・製作・販売・施工まで一貫対応。オリジナル商品開発や看板材料販売も自社で行っています。",
  },
  {
    img: visual("company-about-network"),
    title: "全国50拠点以上の施工ネットワーク",
    desc: "グリーンクロスグループのネットワークを活かし、名古屋本社を中心に東京・千葉・大阪・福岡・札幌から全国対応。",
  },
  {
    img: visual("company-about-trust"),
    title: "上場グループの信頼性",
    desc: "2015年より東証上場「グリーンクロス」グループの一員。確かな経営基盤のもと、安心してお任せいただけます。",
  },
]

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "株式会社トレード",
  foundingDate: "1990-07",
  url: "https://www.tenpo-kanban-navi.com/company",
  parentOrganization: {
    "@type": "Organization",
    name: "グリーンクロス",
  },
  address: {
    "@type": "PostalAddress",
    postalCode: "464-0850",
    addressRegion: "愛知県",
    addressLocality: "名古屋市",
    streetAddress: "千種区今池4丁目1-4 グリーンクロスビル4F",
    addressCountry: "JP",
  },
  telephone: "052-265-7603",
}

function telHref(tel: string) {
  return `tel:${tel.replace(/-/g, "")}`
}

function ExternalSite({ name, url, desc }: { name: string; url: string; desc?: string }) {
  return (
    <li>
      <a href={url} target="_blank" rel="noopener noreferrer" className="group flex min-h-14 items-center justify-between gap-5 py-4">
        <span>
          <span className="block text-[17px] font-black leading-snug text-primary group-hover:underline group-hover:underline-offset-4">
            <Jp>{name}</Jp>
          </span>
          {desc ? <span className="mt-1 block text-base leading-[1.75] text-foreground">{desc}</span> : null}
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
      </a>
    </li>
  )
}

export const metadata: Metadata = pageMetadata({
  title: "運営会社｜株式会社トレード（サインシティ）｜店舗看板ナビ",
  description:
    "店舗看板ナビは1990年設立・看板通販サインシティを運営する株式会社トレード（東証上場グリーンクロスグループ／全国50拠点以上）が運営。看板のデザイン・製作・全国施工まで対応。",
  path: "/company",
})

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
      />
      <SiteHeader />
      <main>
        <PageHero
          kicker="運営会社"
          title={"1990年から、\n看板をつくっています。"}
          lead="店舗看板ナビは、看板通販「サインシティ」を運営する株式会社トレードのサイトです。東証上場グリーンクロスグループの一員です。"
          intro="店舗看板ナビは、1990年設立・ネット草創期から看板通販「サインシティ」を運営する株式会社トレードが運営しています。2015年からは、全国50拠点以上をもつ東証上場グリーンクロスグループの一員として、確かな基盤のもと看板のデザイン・製作・全国施工までトータルに対応しています。"
          breadcrumbs={[{ label: "運営会社" }]}
          image={visual("company-about-history")}
          facts={[
            { label: "会社の設立", value: "1990年7月" },
            { label: "通販の開始", value: "2001年" },
            { label: "グループの拠点", value: "全国50か所以上" },
          ]}
          location="company"
        />

        {/* 強み */}
        <Band labelledBy="company-about-heading">
          <SectionHeading id="company-about-heading" title="看板のことなら、最初から最後まで" lead="数百種類の看板を取り扱い、デザインから製作、オリジナル商品の開発、材料の販売、全国の取り付けまで行っています。" />
          <PhotoColumns cols={2} className="mt-8 md:mt-10" items={STRENGTHS.map((s) => ({ id: s.title, title: s.title, text: s.desc, image: s.img }))} />
        </Band>

        {/* 会社概要 */}
        <Band labelledBy="company-profile-heading" tone="tint">
          <SplitSection id="company-profile-heading" title="会社概要">
            <dl className="divide-y divide-border border-y border-border">
              {COMPANY_INFO.map((row) => (
                <div key={row.label} className="grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <dt className="text-base font-bold text-primary">{row.label}</dt>
                  <dd className="text-base leading-[1.8] text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </SplitSection>
        </Band>

        {/* 沿革 */}
        <Band labelledBy="company-history-heading">
          <SplitSection id="company-history-heading" title="これまでの歩み">
            <ol className="divide-y divide-border border-y border-border">
              {COMPANY_HISTORY.map((item) => (
                <li key={item.year} className="grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline">
                  <p className="text-xl font-black text-primary">{item.year}</p>
                  <p className="text-base leading-[1.8] text-foreground">{item.text}</p>
                </li>
              ))}
            </ol>
          </SplitSection>
        </Band>

        {/* 拠点 */}
        <Band labelledBy="company-locations-heading" tone="tint">
          <SplitSection id="company-locations-heading" title="全国の拠点" lead="名古屋の本社を中心に、東京・千葉・大阪・福岡・札幌から、全国のお客様に対応しています。">
            <ul className="divide-y divide-border border-y border-border">
              {COMPANY_LOCATIONS.map((loc) => (
                <li key={loc.name} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                  <h3 className="text-[17px] font-black text-primary">
                    <Jp>{loc.name}</Jp>
                  </h3>
                  <address className="text-base not-italic leading-[1.8] text-foreground">
                    〒{loc.zip}　{loc.address}
                    {(loc.tel || loc.fax) && (
                      <span className="flex flex-wrap gap-x-6">
                        {loc.tel && (
                          <a href={telHref(loc.tel)} className="inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4 hover:text-accent sm:min-h-0">
                            電話 {loc.tel}
                          </a>
                        )}
                        {loc.fax && <span className="inline-flex min-h-11 items-center sm:min-h-0">FAX {loc.fax}</span>}
                      </span>
                    )}
                  </address>
                </li>
              ))}
            </ul>
          </SplitSection>
        </Band>

        {/* 運営サイト・グループ会社 */}
        <Band labelledBy="company-network-heading">
          <SplitSection id="company-network-heading" title="運営サイトとグループ会社">
            {[
              { title: "運営サイト", sites: RELATED_SITES },
              { title: "グループ会社", sites: GROUP_SITES },
            ].map((g, i) => (
              <div key={g.title} className={i > 0 ? "mt-10" : ""}>
                <h3 className="text-xl font-black text-primary">{g.title}</h3>
                <ul className="mt-3 divide-y divide-border border-y border-border">
                  {g.sites.map((site) => (
                    <ExternalSite key={site.url} {...site} />
                  ))}
                </ul>
              </div>
            ))}
          </SplitSection>
        </Band>

        {/* ⑦ 最終CTA */}
        <ContactChannels
          title="看板のことなら、お気軽にご相談ください"
          subtitle="看板の種類選び・デザイン・製作・全国施工まで、専門スタッフがまとめてご相談に応じます。お見積もり・ご質問は無料です。"
          location="company"
        />
      </main>
      <SiteFooter />
    </div>
  )
}

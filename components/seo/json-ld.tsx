import { absUrl, SITE_NAME, SITE_URL } from "@/lib/seo"
import { COMPANY_LOCATIONS, COMPANY_NAME } from "@/data/company"
import { SITE_CONTACT } from "@/data/site-contact"

type LdObject = Record<string, unknown>

export function JsonLd({ data }: { data: LdObject | LdObject[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export type BreadcrumbItem = { label: string; href?: string }

export function breadcrumbLd(items: BreadcrumbItem[]): LdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: absUrl(item.href) } : {}),
    })),
  }
}

export function faqLd(faqs: { q: string; a: string }[]): LdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}

/** 看板製作・施工サービスとしての構造化データ（各LPで利用） */
export function serviceLd(input: { name: string; description: string; path: string; image?: string }): LdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absUrl(input.path),
    ...(input.image ? { image: absUrl(input.image) } : {}),
    serviceType: "看板の製作・施工",
    areaServed: { "@type": "Country", name: "日本" },
    provider: { "@id": `${SITE_URL}/#organization` },
  }
}

/** 記事（ガイド）ページの構造化データ */
export function articleLd(input: {
  title: string
  description: string
  path: string
  image: string
  datePublished: string
  dateModified?: string
}): LdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    image: [absUrl(input.image)],
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: "ja",
    mainEntityOfPage: { "@type": "WebPage", "@id": absUrl(input.path) },
    author: { "@type": "Organization", name: `${SITE_NAME}編集部`, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_NAME,
      logo: { "@type": "ImageObject", url: absUrl("/apple-icon.png") },
    },
  }
}

const HQ = COMPANY_LOCATIONS[0]

export const ORGANIZATION_LD: LdObject = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY_NAME,
  alternateName: SITE_NAME,
  url: SITE_URL,
  logo: absUrl("/apple-icon.png"),
  telephone: SITE_CONTACT.telDisplay,
  address: {
    "@type": "PostalAddress",
    postalCode: HQ.zip,
    addressRegion: "愛知県",
    addressLocality: "名古屋市中川区",
    streetAddress: "山王4-5-10 学宝社ビル3F",
    addressCountry: "JP",
  },
  sameAs: [
    "https://www.trade-sign.com/",
    "https://trade-sign.jp/",
    "https://cuvic.com/",
  ],
}

export const WEBSITE_LD: LdObject = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "ja",
  publisher: { "@id": `${SITE_URL}/#organization` },
}

/** サイト内の固定ルート。リンク先の変更はここだけ直す。 */
export const ROUTES = {
  home: "/",
  signTypes: "/sign-types",
  industries: "/industries",
  price: "/price",
  installation: "/service/installation",
  productionOnly: "/service/production-only",
  photoConsult: "/service/photo-consult",
  inspection: "/service/inspection",
  removal: "/service/removal",
  repair: "/service/repair",
  design: "/service/design",
  area: "/area",
  guide: "/guide",
  diagnosis: "/diagnosis",
  flow: "/flow",
  faq: "/faq",
  company: "/company",
  contact: "/contact",
  contactThanks: "/contact/thanks",
  privacy: "/privacy",
} as const

export function signTypePath(slug: string): string {
  return `/sign-types/${slug}`
}

export function industryPath(slug: string): string {
  return `/industries/${slug}`
}

export function guidePath(slug: string): string {
  return `/guide/${slug}`
}

export function guideCategoryPath(slug: string): string {
  return `/guide/category/${slug}`
}

export function areaPath(slug: string): string {
  return `/area/${slug}`
}

/** サイト内の固定ルート。リンク先の変更はここだけ直す。 */
export const ROUTES = {
  home: "/",
  signTypes: "/sign-types",
  industries: "/industries",
  price: "/price",
  installation: "/service/installation",
  productionOnly: "/service/production-only",
  photoConsult: "/service/photo-consult",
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

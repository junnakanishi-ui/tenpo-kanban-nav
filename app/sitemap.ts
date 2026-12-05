import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"
import { ROUTES, industryPath } from "@/lib/routes"
import { signTypes } from "@/data/signTypes"
import { industries } from "@/data/industries"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly"
  ): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  })

  const staticPages: MetadataRoute.Sitemap = [
    entry("/", 1, "weekly"),
    entry(ROUTES.signTypes, 0.9, "weekly"),
    entry(ROUTES.industries, 0.8),
    entry(ROUTES.price, 0.8),
    entry(ROUTES.installation, 0.7),
    entry(ROUTES.productionOnly, 0.7),
    entry(ROUTES.photoConsult, 0.6),
    entry(ROUTES.diagnosis, 0.7),
    entry(ROUTES.flow, 0.6),
    entry(ROUTES.faq, 0.6),
    entry(ROUTES.company, 0.4),
    entry(ROUTES.contact, 0.5),
    entry(ROUTES.privacy, 0.2, "yearly"),
  ]

  const signPages = signTypes.filter((s) => s.ready).map((s) => entry(s.href, 0.9, "weekly"))
  const industryPages = industries.map((i) => entry(industryPath(i.slug), 0.7))

  return [...staticPages, ...signPages, ...industryPages]
}

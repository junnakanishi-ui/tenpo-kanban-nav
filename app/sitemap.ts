import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"
import { ROUTES, areaPath, guideCategoryPath, guidePath, industryPath } from "@/lib/routes"
import { signTypes } from "@/data/signTypes"
import { industries } from "@/data/industries"
import { GUIDE_ARTICLES, GUIDE_CATEGORIES } from "@/data/guides"
import { AREAS } from "@/data/areas"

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
    entry(ROUTES.design, 0.7),
    entry(ROUTES.inspection, 0.7),
    entry(ROUTES.removal, 0.7),
    entry(ROUTES.repair, 0.7),
    entry(ROUTES.area, 0.6),
    entry(ROUTES.guide, 0.8, "weekly"),
    entry(ROUTES.diagnosis, 0.7),
    entry(ROUTES.flow, 0.6),
    entry(ROUTES.faq, 0.6),
    entry(ROUTES.company, 0.4),
    entry(ROUTES.contact, 0.5),
    entry(ROUTES.privacy, 0.2, "yearly"),
  ]

  const signPages = signTypes.filter((s) => s.ready).map((s) => entry(s.href, 0.9, "weekly"))
  const industryPages = industries.map((i) => entry(industryPath(i.slug), 0.7))
  const guideCategoryPages = GUIDE_CATEGORIES.map((c) => entry(guideCategoryPath(c.slug), 0.6, "weekly"))
  const guidePages = GUIDE_ARTICLES.map((a) => ({
    url: `${SITE_URL}${guidePath(a.slug)}`,
    lastModified: new Date(a.updatedAt ?? a.publishedAt),
    changeFrequency: "monthly" as const,
    priority: a.featured ? 0.8 : 0.7,
  }))
  const areaPages = AREAS.map((a) => entry(areaPath(a.slug), 0.5))

  return [...staticPages, ...signPages, ...industryPages, ...guideCategoryPages, ...guidePages, ...areaPages]
}

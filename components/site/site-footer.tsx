import Link from "next/link"
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react"
import { SITE_CONTACT } from "@/data/site-contact"
import { signTypes } from "@/data/signTypes"
import { industries } from "@/data/industries"
import { GUIDE_CATEGORIES } from "@/data/guides/categories"
import { ROUTES, guideCategoryPath, industryPath } from "@/lib/routes"
import { Jp } from "@/components/site/jp"

type FooterLink = { label: string; href: string; ready?: boolean; external?: boolean }

const SERVICE_LINKS: FooterLink[] = [
  { label: "料金の目安", href: ROUTES.price },
  { label: "30秒 看板診断", href: ROUTES.diagnosis },
  { label: "写真を送って相談", href: ROUTES.photoConsult },
  { label: "看板デザイン制作", href: ROUTES.design },
  { label: "全国施工", href: ROUTES.installation },
  { label: "製作のみのご依頼", href: ROUTES.productionOnly },
  { label: "看板の点検", href: ROUTES.inspection },
  { label: "看板の撤去", href: ROUTES.removal },
  { label: "看板の修理・LED交換", href: ROUTES.repair },
  { label: "対応エリア（全国47都道府県）", href: ROUTES.area },
  { label: "ご依頼の流れ", href: ROUTES.flow },
  { label: "よくある質問", href: ROUTES.faq },
]

const GUIDE_LINKS: FooterLink[] = [
  ...GUIDE_CATEGORIES.map((c) => ({ label: c.name, href: guideCategoryPath(c.slug) })),
  { label: "すべての記事を見る", href: ROUTES.guide },
]

const COMPANY_LINKS: FooterLink[] = [
  { label: "運営会社", href: ROUTES.company },
  { label: "お問い合わせ", href: ROUTES.contact },
  { label: "プライバシーポリシー", href: ROUTES.privacy },
]

const GROUP_LINKS: FooterLink[] = [
  { label: "看板通販サインシティ", href: "https://www.trade-sign.com/", external: true },
  { label: "看板施工 CUVIC CITY", href: "https://cuvic.com/", external: true },
  { label: "キュービック東京", href: "https://cuvic-sign.com/", external: true },
  { label: "キュービック大阪", href: "https://cuvic-osaka.com/", external: true },
]

function FooterList({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-primary"><Jp>{title}</Jp></h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            {l.ready === false ? (
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground/50" aria-disabled="true">
                {l.label}
                <span className="rounded bg-muted px-1.5 py-0.5 text-[12px] font-bold text-muted-foreground/70">準備中</span>
              </span>
            ) : l.external ? (
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-foreground transition-colors hover:text-primary"
              >
                {l.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link href={l.href} className="text-sm text-foreground transition-colors hover:text-primary">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  const signLinks: FooterLink[] = [
    ...signTypes.map((s) => ({ label: s.name, href: s.href, ready: s.ready })),
    { label: "すべての看板を見る", href: ROUTES.signTypes },
  ]
  const industryLinks: FooterLink[] = [
    ...industries.map((i) => ({ label: i.name, href: industryPath(i.slug) })),
    { label: "業種一覧", href: ROUTES.industries },
  ]

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2" aria-label="店舗看板ナビ トップへ">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold"
              >
                看
              </span>
              <span className="text-base font-bold text-primary md:text-lg">店舗看板ナビ</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-foreground">
              店舗看板の種類・価格・設置方法が、はじめてでもわかる看板選びナビ。
              <br />
              看板製作のみも大歓迎、施工は全国47都道府県に対応します。
            </p>
            <div className="mt-5 space-y-2.5">
              <a
                href={SITE_CONTACT.telHref}
                className="flex items-center gap-2 text-sm font-bold text-primary hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {SITE_CONTACT.telDisplay}
              </a>
              <a
                href={SITE_CONTACT.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-foreground hover:text-primary"
              >
                <MessageCircle className="h-4 w-4 text-[#06C755]" aria-hidden="true" />
                公式LINEで相談
              </a>
              <Link
                href={SITE_CONTACT.contactPath}
                className="flex items-center gap-2 text-sm text-foreground hover:text-primary"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                お問い合わせフォーム
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">電話受付：{SITE_CONTACT.hours.tel}</p>
            <p className="text-xs text-muted-foreground">LINE・フォーム：{SITE_CONTACT.hours.lineForm}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-8 lg:grid-cols-4">
            <FooterList title="看板の種類" links={signLinks} />
            <FooterList title="業種から選ぶ" links={industryLinks} />
            <FooterList title="サービス" links={SERVICE_LINKS} />
            <div className="space-y-8">
              <FooterList title="看板の知識・ガイド" links={GUIDE_LINKS} />
              <FooterList title="会社情報" links={COMPANY_LINKS} />
              <FooterList title="運営サイト" links={GROUP_LINKS} />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} 株式会社トレード（看板通販サインシティ運営）</p>
          <p>東証上場グリーンクロスグループ ／ 名古屋・東京・千葉・大阪・福岡・札幌</p>
        </div>
      </div>
    </footer>
  )
}

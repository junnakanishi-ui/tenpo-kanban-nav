import { SectionHeading } from "@/components/site/section-heading"
import { SignDresser, type DresserItem } from "@/components/explain/sign-dresser"
import { contactHref } from "@/lib/contact-href"
import { DRESS_NONE, DRESS_SET, DRESS_SIGNS, dressImage } from "@/data/sign-explain"
import { PRICE_ROWS } from "@/data/price-guide"
import { signTypes } from "@/data/signTypes"
import { ROUTES, signTypePath } from "@/lib/routes"

type Props = {
  id?: string
  title: string
  lead?: string
  /** 出す看板を絞る（省略時は全部） */
  only?: string[]
  initial?: string
  location: string
  className?: string
}

/** 看板の着せ替えの区画。写真・説明は data/sign-explain.ts、価格と納期は data/price-guide.ts を使う */
export function SignDresserSection({ id = "dresser", title, lead, only, initial = "plate-sign", location, className = "bg-background" }: Props) {
  const signs = only ? DRESS_SIGNS.filter((s) => only.includes(s.slug)) : DRESS_SIGNS
  const items: DresserItem[] = [
    {
      slug: "none",
      name: "看板なし",
      what: "看板がないと、何のお店なのか、開いているのかもわかりません。看板を選んで、見くらべてみてください。",
      night: "明かりがついていても、何の店かは伝わりません。",
      day: DRESS_NONE.day,
      dark: DRESS_NONE.night,
      contactHref: ROUTES.contact,
    },
    ...signs.map((s): DresserItem => {
      const row = PRICE_ROWS.find((r) => r.slug === s.slug)
      const st = signTypes.find((t) => t.slug === s.slug)
      return {
        slug: s.slug,
        name: s.name,
        what: s.what,
        goodFor: s.goodFor,
        night: s.night,
        price: row?.production,
        total: row?.withInstall,
        leadTime: row?.leadTime,
        day: { src: dressImage(s.slug, "day"), alt: s.alt },
        dark: { src: dressImage(s.slug, "night"), alt: s.altNight },
        href: signTypePath(s.slug),
        contactHref: contactHref({ st: st?.name ?? s.name }),
      }
    }),
    {
      slug: "set",
      name: "ぜんぶそろえる",
      what: "正面の文字・突き出し看板・窓の文字・スタンド看板。役割のちがう看板を組み合わせると、遠くの人にも、目の前の人にも伝わります。まとめて頼めば、打ち合わせも取り付けも1回で済みます。",
      night: "正面の文字と突き出し看板が光り、夜道でも営業中だとわかります。",
      day: DRESS_SET.day,
      dark: DRESS_SET.night,
      contactHref: contactHref({ st: "複数の看板をまとめて相談" }),
    },
  ]
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
        <SectionHeading id={`${id}-heading`} title={title} lead={lead} />
        <div className="mt-7 md:mt-9">
          <SignDresser items={items} initial={initial} location={location} />
        </div>
      </div>
    </section>
  )
}

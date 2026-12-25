import Image from "next/image"
import Link from "next/link"
import { COMPANY_NAME } from "@/data/company"
import { ROUTES } from "@/lib/routes"
import { visual } from "@/lib/visual"

/** 記事末尾の執筆・監修表記（E-E-A-T）。書いている人たちの現場写真を添える。 */
export function AuthorBox() {
  const photos = [
    { img: visual("guide-author-consult"), label: "相談・提案" },
    { img: visual("guide-author-factory"), label: "自社工場で製作" },
    { img: visual("guide-author-install"), label: "全国の職人が施工" },
  ]
  return (
    <aside aria-label="この記事について" className="mt-12 overflow-hidden rounded-2xl bg-muted/60 ring-1 ring-border">
      <ul className="grid grid-cols-3 gap-px bg-border">
        {photos.map((p) => (
          <li key={p.label} className="relative aspect-[4/3] bg-muted">
            <Image src={p.img.src} alt={p.img.alt} fill sizes="(min-width: 1024px) 260px, 33vw" className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 pb-1.5 pt-6 text-[12px] font-bold leading-tight text-white sm:px-3 sm:pb-2 sm:text-xs">
              {p.label}
            </span>
          </li>
        ))}
      </ul>
      <div className="p-5 md:p-6">
        <p className="text-xs font-bold tracking-widest text-accent">ABOUT THIS ARTICLE</p>
        <p className="mt-1 text-sm font-black text-primary">執筆・監修：店舗看板ナビ編集部（{COMPANY_NAME}）</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          1990年創業、看板通販「サインシティ」を運営する{COMPANY_NAME}の看板製作・施工スタッフが、現場で日々お客様から受ける質問をもとに執筆しています。
          記載の価格は当サイトおよびグループサイトの税込目安です。
          <Link href={ROUTES.company} className="ml-1 font-bold text-primary underline decoration-accent underline-offset-4">
            運営会社について
          </Link>
        </p>
      </div>
    </aside>
  )
}

import Link from "next/link"
import { BadgeCheck } from "lucide-react"
import { COMPANY_NAME } from "@/data/company"
import { ROUTES } from "@/lib/routes"

/** 記事末尾の執筆・監修表記（E-E-A-T） */
export function AuthorBox() {
  return (
    <aside aria-label="この記事について" className="mt-12 rounded-2xl bg-muted/60 p-5 ring-1 ring-border md:p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-lg font-black text-primary-foreground" aria-hidden="true">
          看
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-sm font-black text-primary">
            <BadgeCheck className="h-4 w-4 text-accent" aria-hidden="true" />
            執筆・監修：店舗看板ナビ編集部（{COMPANY_NAME}）
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            1990年創業、看板通販「サインシティ」を運営する{COMPANY_NAME}の看板製作・施工スタッフが、現場で日々お客様から受ける質問をもとに執筆しています。
            記載の価格は当サイトおよびグループサイトの税込目安です。
            <Link href={ROUTES.company} className="ml-1 font-bold text-primary underline decoration-accent underline-offset-4">
              運営会社について
            </Link>
          </p>
        </div>
      </div>
    </aside>
  )
}

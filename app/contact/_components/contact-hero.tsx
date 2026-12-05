import Link from 'next/link'
import { ChevronRight, CheckCircle2 } from 'lucide-react'

const BADGES = ['製作のみのご依頼も大歓迎', '全国どこでも施工対応', '見積もり・相談は無料', '翌営業日までに返信']

export function ContactHero() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14">
        {/* パンくず */}
        <nav aria-label="パンくずリスト" className="mb-6 md:mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary">
                ホーム
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-bold text-primary" aria-current="page">
              お問い合わせ・無料見積もり
            </li>
          </ol>
        </nav>

        {/* タイトル */}
        <div className="text-center">
          <p className="text-sm font-bold tracking-widest text-accent">CONTACT</p>
          <h1 className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            無料見積もり・ご相談フォーム
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            「どんな看板にするか決まっていない」「サイズがわからない」段階でも大丈夫です。
            <br className="hidden md:block" />
            わかる範囲でご記入いただければ、担当者が
            <strong className="font-bold text-primary">翌営業日まで</strong>
            に概算と最適なご提案をお返しします。
          </p>
          <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2">
            {BADGES.map((b) => (
              <li
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-xs font-bold text-primary ring-1 ring-border"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

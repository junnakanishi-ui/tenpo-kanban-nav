import Link from "@/components/site/link"
import { ArrowRight, Plus } from "lucide-react"
import { FIRST_QUESTIONS } from "@/data/first-questions"
import { ROUTES } from "@/lib/routes"
import { Jp } from "@/components/site/jp"
import { SplitSection } from "@/components/site/section-heading"
import { LineButton } from "@/components/site/line-button"

/**
 * はじめての疑問。質問の下に「ひとことの答え」を最初から出しておき、押すと補足が開く。
 * （開かなくても、読み流すだけで答えがわかるようにする）
 */
export function FirstQuestions({
  location = "home",
  className = "bg-secondary",
  title = "はじめての看板、よくある疑問",
  only,
}: {
  location?: string
  className?: string
  title?: string
  /** 出す質問を絞る（data/first-questions.ts の id。この順に並ぶ） */
  only?: string[]
}) {
  const items = only ? only.map((id) => FIRST_QUESTIONS.find((q) => q.id === id)).filter((q) => q !== undefined) : FIRST_QUESTIONS
  return (
    <section id="faq" aria-labelledby="faq-heading" className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SplitSection
          id="faq-heading"
          title={title}
          lead="はじめての方が気になることを、先にまとめました。ここに無いことも、そのまま聞いてください。"
          aside={
            <div className="flex flex-col items-start gap-3">
              <LineButton label="LINEで質問する" location={`first-questions:${location}`} className="min-h-[3.25rem] text-base" />
              <Link href={ROUTES.faq} className="inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
                よくある質問をぜんぶ見る
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          }
        >
          <ul className="divide-y divide-primary/15 border-y border-primary/15">
            {items.map((item) => (
              <li key={item.id}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden md:py-6">
                    <span>
                      <span className="block text-base font-bold leading-relaxed text-foreground">
                        <Jp>{item.q}</Jp>
                      </span>
                      <span className="mt-1 block text-[1.1875rem] font-black leading-snug text-primary md:text-[1.375rem]">
                        <Jp>{item.short}</Jp>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-primary ring-1 ring-primary/15 transition-transform group-open:rotate-45"
                    >
                      <Plus className="h-5 w-5" strokeWidth={2.5} />
                    </span>
                  </summary>
                  <div className="pb-6 pr-2 md:pr-14">
                    <p className="text-base leading-[1.9] text-foreground">{item.detail}</p>
                    {item.link && (
                      <Link href={item.link.href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 hover:text-accent">
                        {item.link.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </SplitSection>
      </div>
    </section>
  )
}

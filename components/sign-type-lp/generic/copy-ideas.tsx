import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { LineButton } from "@/components/site/line-button"
import { ROUTES } from "@/lib/routes"
import { SectionHeading } from "./section-heading"
import { Jp } from "@/components/site/jp"
import { cardGrid } from "@/lib/card-grid"

export function LpCopyIdeas({ lp }: { lp: SignTypeLP }) {
  if (!lp.copyIdeas) return null
  const { title, lead, groups } = lp.copyIdeas

  return (
    <section id="copy-ideas" aria-labelledby="copy-ideas-heading" className="bg-muted/50">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="copy-ideas-heading" eyebrow="COPY IDEAS" title={title} lead={lead} />

        <ul className={`${cardGrid(groups.length)} mt-10 md:mt-12`}>
          {groups.map((g, i) => (
            <li key={g.industry} className="rounded-2xl bg-card p-5 ring-1 ring-border">
              <p className="text-[12px] font-black tracking-widest text-accent">IDEA {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-base font-black text-primary"><Jp>{g.industry}</Jp></h3>
              <ul className="mt-3 space-y-2">
                {g.lines.map((line) => (
                  <li key={line} className="rounded-lg bg-secondary px-3 py-2 text-sm font-bold leading-snug text-primary">
                    「{line}」
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-2xl bg-card p-5 text-center ring-1 ring-border md:p-7">
          <p className="text-pretty font-bold text-primary">
            文言が決まっていなくても大丈夫。業種とお店の「推し」を教えていただければ、デザインと一緒に文言もご提案します。
          </p>
          <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={`${ROUTES.contact}?st=${encodeURIComponent(lp.name)}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              文言・デザインを相談する
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <LineButton label="LINEで相談する" location={`lp-copy:${lp.slug}`} />
          </div>
        </div>
      </div>
    </section>
  )
}

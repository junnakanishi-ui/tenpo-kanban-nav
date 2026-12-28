import { ArrowRight } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { CtaLink } from "@/components/site/cta-link"
import { LineButton } from "@/components/site/line-button"
import { Jp } from "@/components/site/jp"
import { contactHref } from "@/lib/contact-href"
import { SplitSection } from "@/components/site/section-heading"

/** 看板に入れる言葉の例。業種ごとに、そのまま使える文を並べる */
export function LpCopyIdeas({ lp }: { lp: SignTypeLP }) {
  if (!lp.copyIdeas) return null
  const { title, lead, groups } = lp.copyIdeas

  return (
    <section id="copy-ideas" aria-labelledby="copy-ideas-heading" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SplitSection
          id="copy-ideas-heading"
          title={title}
          lead={lead}
          aside={
            <>
              <p className="text-base font-bold leading-[1.8] text-primary">決まっていなくても大丈夫。業種とお店の「推し」を教えていただければ、デザインと一緒に言葉もご提案します。</p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <CtaLink
                  href={contactHref({ st: lp.name })}
                  location={`lp-copy:${lp.slug}`}
                  className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
                >
                  言葉とデザインを相談する
                  <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
                </CtaLink>
                <LineButton label="LINEで相談する" location={`lp-copy:${lp.slug}`} className="min-h-[3.25rem]" />
              </div>
            </>
          }
        >
          <ul className="divide-y divide-primary/15 border-y border-primary/15">
            {groups.map((g) => (
              <li key={g.industry} className="grid gap-x-8 gap-y-2.5 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] md:py-6">
                <h3 className="text-base font-bold text-accent">
                  <Jp>{g.industry}</Jp>
                </h3>
                <ul className="space-y-2">
                  {g.lines.map((line) => (
                    <li key={line} className="text-[17px] font-black leading-[1.6] text-primary md:text-lg">
                      <Jp>{`「${line}」`}</Jp>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </SplitSection>
      </div>
    </section>
  )
}

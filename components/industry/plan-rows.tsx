import { ArrowRight } from "lucide-react"
import { CheckLines } from "@/components/service/blocks"
import { CtaLink } from "@/components/site/cta-link"
import { Jp } from "@/components/site/jp"
import { contactHref } from "@/lib/contact-href"

type Plan = { id: string; title: string; budget: string; desc: string; items: readonly string[]; total: string }

/** 予算ごとの組み合わせ。金額を大きく、中身を横に */
export function PlanRows({ plans, industry, location, className = "" }: { plans: readonly Plan[]; industry: string; location: string; className?: string }) {
  return (
    <ul className={`space-y-5 ${className}`.trim()}>
      {plans.map((p) => (
        <li key={p.id} className="grid gap-x-10 gap-y-5 rounded-3xl bg-card p-6 ring-1 ring-border md:grid-cols-2 md:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_auto] lg:items-center">
          <div>
            <p className="text-base font-bold leading-snug text-accent">予算 {p.budget}</p>
            <h3 className="mt-1 text-[1.375rem] font-black leading-snug text-primary md:text-2xl">
              <Jp>{p.title}</Jp>
            </h3>
            <p className="mt-2 text-base leading-[1.8] text-foreground">{p.desc}</p>
          </div>
          <CheckLines items={p.items} className="!space-y-1.5" />
          <div className="md:col-span-2 md:flex md:items-center md:justify-between md:gap-8 lg:col-span-1 lg:block lg:min-w-[15rem]">
            <p className="text-[15px] font-bold text-foreground">
              全部あわせて（税込）
              <span className="block text-3xl font-black leading-tight text-primary">{p.total}</span>
            </p>
            <CtaLink
              href={contactHref({ st: `${industry}／${p.title}` })}
              location={`${location}-plan`}
              className="mt-4 inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5 md:mt-0 md:w-auto lg:mt-4 lg:w-full"
            >
              この組み合わせで相談
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
            </CtaLink>
          </div>
        </li>
      ))}
    </ul>
  )
}

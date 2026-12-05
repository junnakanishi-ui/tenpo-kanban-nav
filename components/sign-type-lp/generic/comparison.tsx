import { Check } from "lucide-react"
import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"

export function LpComparison({ lp }: { lp: SignTypeLP }) {
  if (!lp.comparison) return null
  const { title, lead, headers, rows, conclusion } = lp.comparison

  return (
    <section id="comparison" aria-labelledby="comparison-heading" className="bg-muted/50">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="comparison-heading" eyebrow="COMPARISON" title={title} lead={lead} />

        <div className="mt-10 overflow-x-auto rounded-2xl bg-card p-3 ring-1 ring-border md:mt-12 md:p-5">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr>
                <th className="border-b border-border px-3 py-3 font-bold text-muted-foreground">比較項目</th>
                {headers.map((h, i) => (
                  <th
                    key={h}
                    className={`border-b border-border px-3 py-3 font-black text-primary ${i === 0 ? "bg-secondary" : "bg-muted"}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.axis} className="border-b border-border/70 last:border-b-0">
                  <td className="px-3 py-3 font-bold text-muted-foreground">{row.axis}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className={`px-3 py-3 text-primary ${i === 0 ? "bg-secondary/30" : "bg-muted/30"}`}>
                      <span className="inline-flex flex-col">
                        {v}
                        {row.winner === i && (
                          <span className="mt-1 inline-flex items-center gap-0.5 text-xs font-bold text-accent">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                            おすすめ
                          </span>
                        )}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {conclusion && (
          <p className="mt-6 rounded-2xl bg-secondary p-5 text-sm leading-relaxed text-primary md:p-6">{conclusion}</p>
        )}
      </div>
    </section>
  )
}

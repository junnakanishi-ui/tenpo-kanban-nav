import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "./section-heading"

export function LpPriceTable({ lp }: { lp: SignTypeLP }) {
  if (!lp.priceTable) return null
  const { title, lead, columns, rows, notes } = lp.priceTable

  return (
    <section id="price" aria-labelledby="price-heading" className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="price-heading" eyebrow="PRICE LIST" title={title} lead={lead} />

        <div className="mt-10 overflow-x-auto rounded-2xl bg-card p-3 ring-1 ring-border md:mt-12 md:p-5">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-primary">
                {columns.map((c, i) => (
                  <th key={`${c}-${i}`} className="px-3 py-2.5 font-bold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className={`border-b border-border/70 last:border-b-0 ${row.highlight ? "bg-secondary/60" : ""}`}
                >
                  <td className="px-3 py-2.5 font-bold text-primary">
                    {row.label}
                    {row.highlight && (
                      <span className="ml-2 rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                        人気
                      </span>
                    )}
                    {row.note && <span className="block text-xs font-normal text-muted-foreground">{row.note}</span>}
                  </td>
                  {row.values.map((v, i) => (
                    <td key={i} className="px-3 py-2.5 text-primary">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {notes && notes.length > 0 && (
          <ul className="mt-4 space-y-1 text-xs leading-relaxed text-muted-foreground">
            {notes.map((n) => (
              <li key={n}>※{n}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

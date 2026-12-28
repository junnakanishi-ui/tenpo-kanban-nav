import type { SignTypeLP } from "@/data/sign-types/lp-types"
import { SectionHeading } from "@/components/site/section-heading"

/**
 * 価格表。PCは表、スマホは1行ずつ「大きさ → 金額」の縦の並びにする
 * （表を横に動かさないと金額が見えない、を避けるため）。
 */
export function LpPriceTable({ lp }: { lp: SignTypeLP }) {
  if (!lp.priceTable) return null
  const { title, lead, columns, rows, notes } = lp.priceTable

  return (
    <section id="price" aria-labelledby="price-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading id="price-heading" title={title} lead={lead} />

        <div className="mt-8 overflow-hidden rounded-3xl bg-card ring-1 ring-border md:mt-10">
          <table role="table" className="w-full border-collapse text-left max-md:block">
            <thead className="max-md:sr-only">
              <tr role="row" className="bg-primary text-primary-foreground">
                {columns.map((c, i) => (
                  <th key={`${c}-${i}`} role="columnheader" scope="col" className="px-5 py-4 text-base font-bold lg:px-6">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="max-md:block">
              {rows.map((row) => (
                <tr
                  key={row.label}
                  role="row"
                  className={`border-b border-border last:border-b-0 max-md:block max-md:px-5 max-md:py-5 ${row.highlight ? "bg-secondary" : ""}`}
                >
                  <th role="rowheader" scope="row" className="px-5 py-4 align-top text-[17px] font-black leading-snug text-primary max-md:block max-md:p-0 max-md:text-lg lg:px-6">
                    {row.label}
                    {row.highlight && (
                      <span className="ml-2 inline-block rounded bg-accent px-2 py-0.5 align-[0.1em] text-[15px] font-bold leading-normal text-accent-foreground">人気</span>
                    )}
                    {row.note && <span className="mt-1 block text-[15px] font-normal text-foreground">{row.note}</span>}
                  </th>
                  {row.values.map((v, i) => (
                    <td
                      key={i}
                      role="cell"
                      data-label={columns[i + 1]}
                      className={`px-5 py-4 align-top text-base leading-[1.7] text-foreground max-md:mt-2 max-md:grid max-md:grid-cols-[8.5rem_minmax(0,1fr)] max-md:gap-x-3 max-md:p-0 max-md:before:text-[15px] max-md:before:font-bold max-md:before:leading-[1.8] max-md:before:text-primary max-md:before:content-[attr(data-label)] lg:px-6 ${
                        /[0-9]円/.test(v) ? "font-bold text-primary" : ""
                      }`}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {notes && notes.length > 0 && (
          <ul className="mt-5 space-y-1 text-[15px] leading-[1.8] text-foreground">
            {notes.map((n) => (
              <li key={n}>※{n}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

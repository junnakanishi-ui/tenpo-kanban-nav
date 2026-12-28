"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, Minus, Plus } from "lucide-react"
import type { EstimateConfig } from "@/data/sign-types/lp-types"
import { LineButton } from "@/components/site/line-button"
import { encodeGenericParams } from "@/lib/simulator-params"
import { ROUTES } from "@/lib/routes"

type Selection = Record<string, string>

function initialSelection(config: EstimateConfig): Selection {
  const s: Selection = {}
  for (const step of config.steps) s[step.id] = step.defaultId ?? step.options[0].id
  return s
}

const round100 = (n: number) => Math.round(n / 100) * 100
const fmt = (n: number) => n.toLocaleString("ja-JP")

export function calcEstimate(config: EstimateConfig, sel: Selection, qty: number, withInstall: boolean) {
  let base = 0
  let factor = 1
  let addPerUnit = 0
  let addPerOrder = 0
  for (const step of config.steps) {
    const opt = step.options.find((o) => o.id === sel[step.id]) ?? step.options[0]
    if (step.mode === "base") base += opt.price ?? 0
    else if (step.mode === "factor") factor *= opt.factor ?? 1
    else if (step.perOrder) addPerOrder += opt.price ?? 0
    else addPerUnit += opt.price ?? 0
  }
  const production = round100((base * factor + addPerUnit) * qty + addPerOrder)
  const install = withInstall && config.install ? config.install.price : 0
  return { production, install, total: production + install }
}

export function QuickEstimate({ config, slug }: { config: EstimateConfig; slug: string }) {
  const [sel, setSel] = useState<Selection>(() => initialSelection(config))
  const [qty, setQty] = useState(config.qty?.default ?? 1)
  const [withInstall, setWithInstall] = useState(false)

  const result = useMemo(() => calcEstimate(config, sel, qty, withInstall), [config, sel, qty, withInstall])

  const summary = config.steps.map((step) => {
    const opt = step.options.find((o) => o.id === sel[step.id]) ?? step.options[0]
    return { title: step.title, label: opt.label }
  })
  const choice = withInstall && config.install ? "製作＋施工" : "製作のみ"
  const optionsText = summary.map((s) => `${s.title}: ${s.label}`).join(" / ")
  const contactHref = `${ROUTES.contact}?${encodeGenericParams({
    signType: config.signTypeLabel,
    options: optionsText,
    qty: config.qty ? qty : undefined,
    estimatedPrice: result.total,
    choice,
  })}`

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className="space-y-4">
        {config.steps.map((step, idx) => (
          <fieldset key={step.id} className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-6">
            <legend className="sr-only">{step.title}</legend>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-base font-black text-primary-foreground">
                {idx + 1}
              </span>
              <h3 className="text-lg font-black text-primary">{step.title}</h3>
            </div>
            {step.help && <p className="mt-2 text-base leading-[1.75] text-foreground">{step.help}</p>}
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {step.options.map((opt) => {
                const active = sel[step.id] === opt.id
                return (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setSel((s) => ({ ...s, [step.id]: opt.id }))}
                    aria-pressed={active}
                    className={`flex items-start justify-between gap-3 rounded-xl px-4 py-3 text-left transition ${
                      active ? "bg-secondary ring-2 ring-primary" : "bg-background ring-1 ring-border hover:bg-secondary/50"
                    }`}
                  >
                    <span>
                      <span className="block text-base font-bold leading-snug text-primary">{opt.label}</span>
                      {opt.desc && <span className="mt-1 block text-[15px] leading-[1.7] text-foreground">{opt.desc}</span>}
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      {opt.badge && (
                        <span className="rounded bg-accent px-2 py-0.5 text-[15px] font-bold leading-normal text-accent-foreground">
                          {opt.badge}
                        </span>
                      )}
                      {active && <Check className="h-4 w-4 text-primary" strokeWidth={3} aria-hidden="true" />}
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>
        ))}

        {config.qty && (
          <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-black text-primary">{config.qty.label}</h3>
              <div className="inline-flex items-center rounded-full bg-background ring-1 ring-border">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(config.qty!.min, q - 1))}
                  aria-label="数量を減らす"
                  className="flex h-12 w-12 items-center justify-center text-primary"
                >
                  <Minus className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="min-w-[4rem] text-center text-lg font-black text-primary">
                  {qty}
                  {config.qty.unit}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(config.qty!.max, q + 1))}
                  aria-label="数量を増やす"
                  className="flex h-12 w-12 items-center justify-center text-primary"
                >
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {config.install && (
          <label
            className={`flex cursor-pointer items-start gap-3 rounded-2xl p-5 transition md:p-6 ${
              withInstall ? "bg-secondary ring-2 ring-primary" : "bg-card ring-1 ring-border"
            }`}
          >
            <input
              type="checkbox"
              checked={withInstall}
              onChange={(e) => setWithInstall(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0f2742]"
            />
            <span>
              <span className="block text-base font-bold text-primary">
                {config.install.label}（+¥{fmt(config.install.price)}〜）
              </span>
              <span className="mt-1 block text-[15px] leading-[1.7] text-foreground">{config.install.desc}</span>
            </span>
          </label>
        )}
      </div>

      <aside className="rounded-3xl bg-card p-6 ring-1 ring-border md:p-7 lg:sticky lg:top-24">
        <p className="text-xl font-black text-primary">{config.signTypeLabel}の概算</p>
        <dl className="mt-4 space-y-2 text-[15px] text-foreground">
          {summary.map((s) => (
            <div key={s.title} className="flex justify-between gap-3">
              <dt>{s.title}</dt>
              <dd className="text-right font-bold text-primary">{s.label}</dd>
            </div>
          ))}
          {config.qty && (
            <div className="flex justify-between gap-3">
              <dt>{config.qty.label}</dt>
              <dd className="font-bold text-primary">
                {qty}
                {config.qty.unit}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-5 border-t border-border pt-5">
          <div className="flex items-baseline justify-between">
            <span className="text-base font-bold text-primary">製作費</span>
            <span className="text-xl font-black text-primary">¥{fmt(result.production)}</span>
          </div>
          {withInstall && config.install && (
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-base font-bold text-primary">取り付け費（目安）</span>
              <span className="text-xl font-black text-primary">¥{fmt(result.install)}〜</span>
            </div>
          )}
          <div className="mt-3 rounded-2xl bg-secondary px-4 py-3">
            <p className="text-[15px] font-bold text-foreground">合計の目安（税込）</p>
            <p className="text-[2rem] font-black leading-tight text-primary">
              ¥{fmt(result.total)}
              <span className="ml-1 text-sm">〜</span>
            </p>
          </div>
        </div>

        <Link
          href={contactHref}
          data-loc={`estimate:${slug}`}
          className="mt-5 flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-base font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
        >
          この内容で見積もりを頼む
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </Link>
        <LineButton label="LINEで相談する" location={`lp-estimate:${slug}`} className="mt-2.5 min-h-[3.25rem] w-full" />
        <p className="mt-3 text-center text-[15px] font-bold text-primary">見積もり無料・しつこい営業はしません</p>

        <ul className="mt-4 space-y-1 text-[15px] leading-[1.7] text-foreground">
          {config.notes.map((n) => (
            <li key={n}>※{n}</li>
          ))}
        </ul>
      </aside>
    </div>
  )
}

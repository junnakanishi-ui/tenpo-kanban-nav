"use client"

import { useMemo, useState } from "react"
import type { EstimateConfig, EstimateOption, EstimateStep } from "@/data/sign-types/lp-types"
import { calcProduction, pickOption, type EstimateSelection } from "@/lib/estimate"
import { encodeGenericParams } from "@/lib/simulator-params"
import { ROUTES } from "@/lib/routes"
import { GlassScale } from "@/components/sign-type-lp/simulator/glass-scale"
import { figureView, SignFigure } from "@/components/sign-type-lp/simulator/sign-figure"
import { SizeScale } from "@/components/sign-type-lp/simulator/size-scale"
import { ChipOptions, CountInput, Note, PhotoOptions, ResultPanel, SimulatorShell, Step, SubLabel, yen, type Choice } from "@/components/sign-type-lp/simulator/ui"

function initialSelection(config: EstimateConfig): EstimateSelection {
  return Object.fromEntries(config.steps.map((s) => [s.id, s.defaultId ?? s.options[0].id]))
}

/** 8種類の看板ページで使う料金計算。選択肢と金額は data/sign-types/lp/*.ts の estimate に書く */
export function QuickEstimate({ config, slug }: { config: EstimateConfig; slug: string }) {
  const [sel, setSel] = useState<EstimateSelection>(() => initialSelection(config))
  const [qty, setQty] = useState(config.qty?.default ?? 1)
  const [choice, setChoice] = useState<Choice>("only")
  const q = config.qty

  const only = useMemo(() => calcProduction(config, sel, qty), [config, sel, qty])
  // 取り付け費は、種類によって違うものがある（自立看板など）
  const installFee = config.install ? (config.steps.map((s) => pickOption(config, s, sel, qty).installPrice).find((v) => v != null) ?? config.install.price) : undefined
  const install = installFee != null ? only + installFee : undefined
  const total = choice === "install" && install != null ? install : only

  const pick = (step: EstimateStep, id: string) => setSel((s) => ({ ...s, [step.id]: id }))

  /** 追加料金は、いま選んでいる大きさと数で計算して見せる */
  const priceLabel = (step: EstimateStep, o: EstimateOption): string | undefined => {
    if (step.mode === "base") return `${q?.per ? `${q.per} ` : ""}${yen(o.price ?? 0)}`
    const free = step.options.find((x) => (x.factor ?? 1) === 1 && !x.price) ?? step.options[0]
    const diff = calcProduction(config, { ...sel, [step.id]: o.id }, qty) - calcProduction(config, { ...sel, [step.id]: free.id }, qty)
    return diff === 0 ? undefined : `${diff > 0 ? "＋" : "−"}${yen(Math.abs(diff))}`
  }

  /** 追加料金がかかる分け方（「デザインもお願いする」など）には、いちばん安いときの金額を添える */
  const groupExtra = (step: EstimateStep, group: string): string | undefined => {
    if (step.mode === "base") return undefined
    const fees = step.options.filter((o) => o.group === group).map((o) => o.price ?? 0)
    const min = Math.min(...fees)
    return min > 0 ? `＋${yen(min)}${fees.length > 1 ? "〜" : ""}` : undefined
  }

  const countBody = q ? (
    <>
      <CountInput label={q.label} value={qty} unit={q.unit} min={q.min} max={q.max} onChange={setQty} />
      {q.scale === "glass" ? <GlassScale area={qty} /> : null}
    </>
  ) : null

  const renderStep = (step: EstimateStep) => {
    const current = pickOption(config, step, sel, qty)
    const inGroup = step.groups ? step.options.filter((o) => o.group === current.group) : step.options
    const figures = inGroup.flatMap((o) => (o.figure ? [o.figure] : []))
    const view = figures.length ? figureView(figures) : null
    const cols = step.cols ?? (inGroup.length === 2 || inGroup.length === 4 ? 2 : 3)
    return (
      <Step key={step.id} title={step.title} lead={step.help}>
        {step.groups ? (
          <PhotoOptions
            name={`${step.id}-group`}
            legend={step.title}
            cols={2}
            options={step.groups.map((g) => ({ value: g.id, label: g.label, text: g.text, image: g.image, extra: groupExtra(step, g.id) }))}
            value={current.group ?? step.groups[0].id}
            onChange={(id) => {
              const g = step.groups?.find((x) => x.id === id)
              const next = step.options.find((o) => o.id === g?.defaultId) ?? step.options.find((o) => o.group === id)
              if (next) pick(step, next.id)
            }}
          />
        ) : null}
        {inGroup.length > 1 ? (
          inGroup.some((o) => o.image || o.figure) ? (
            <PhotoOptions
              name={step.id}
              legend={step.name}
              cols={cols}
              options={inGroup.map((o) => ({
                value: o.id,
                label: o.label,
                text: o.desc,
                extra: priceLabel(step, o),
                tag: o.tag,
                image: o.image,
                figure: o.figure && view ? <SignFigure figure={o.figure} view={view} label={`身長170cmの人と比べた「${o.label}」の大きさ`} /> : undefined,
              }))}
              value={current.id}
              onChange={(id) => pick(step, id)}
            />
          ) : (
            <ChipOptions
              name={step.id}
              legend={step.name}
              cols={cols}
              options={inGroup.map((o) => ({ value: o.id, label: o.label, text: o.desc, extra: priceLabel(step, o), tag: o.tag }))}
              value={current.id}
              onChange={(id) => pick(step, id)}
            />
          )
        ) : null}
        {step.note ? <Note>{step.note}</Note> : null}
        {q?.inStep === step.id ? (
          <>
            <SubLabel>{q.label}</SubLabel>
            {countBody}
            {q.scale === "letters" && current.letterHeight ? <SizeScale h={current.letterHeight} letters={qty} /> : null}
          </>
        ) : null}
      </Step>
    )
  }

  const visible = config.steps.filter((s) => !s.auto)
  // 画面の控えはふだんの言葉で出す。問い合わせには、担当者がすぐわかる正式な仕様名も添えて渡す
  const picked = config.steps.map((step) => {
    const o = pickOption(config, step, sel, qty)
    const g = step.groups?.find((x) => x.id === o.group)
    const single = step.options.filter((x) => x.group === o.group).length === 1
    return { label: step.name, value: g && !single ? `${g.short ?? g.label}・${o.label}` : o.label, formal: o.value }
  })
  // 数は「枚数」とは限らない（文字の数・広さなど）ので、単位を付けて選択内容の中に入れる
  if (q) picked.splice(1, 0, { label: q.label, value: `${qty}${q.unit}`, formal: undefined })
  const rows = picked.map(({ label, value }) => ({ label, value }))

  const href = `${ROUTES.contact}?${encodeGenericParams({
    signType: config.signTypeLabel,
    options: picked.map((r) => `${r.label}: ${r.value}${r.formal ? `［${r.formal}］` : ""}`).join(" / "),
    estimatedPrice: total,
    choice: choice === "install" && config.install ? "製作＋施工" : "製作のみ",
  })}`

  return (
    <SimulatorShell
      total={`${yen(total)}〜`}
      result={
        <ResultPanel
          location={`estimate:${slug}`}
          rows={rows}
          choice={choice}
          onChoice={setChoice}
          only={only}
          onlyFrom
          install={install}
          installFee={installFee}
          installText={config.install?.text}
          href={href}
          notes={config.install ? [...config.notes, config.install.note] : config.notes}
        />
      }
    >
      {visible.map((step, i) =>
        i === 0 && q && !q.inStep
          ? [
              renderStep(step),
              <Step key="qty" title={q.title ?? `${q.label}を選ぶ`} lead={q.help}>
                {countBody}
              </Step>,
            ]
          : renderStep(step),
      )}
    </SimulatorShell>
  )
}

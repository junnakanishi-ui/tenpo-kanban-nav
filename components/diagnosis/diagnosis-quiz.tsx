"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, RotateCcw } from "lucide-react"
import { signTypes } from "@/data/signTypes"
import { LineButton } from "@/components/site/line-button"
import { trackEvent } from "@/lib/analytics"
import { encodeGenericParams } from "@/lib/simulator-params"
import { ROUTES } from "@/lib/routes"

type Place = "wall" | "glass" | "front" | "road" | "upper"
type Purpose = "name" | "night" | "promo" | "premium"
type Budget = "b1" | "b2" | "b3" | "b4"

const PLACES: { id: Place; label: string; desc: string }[] = [
  { id: "wall", label: "建物の壁面・入口の上", desc: "正面の壁に店名を出したい" },
  { id: "glass", label: "ガラス面（窓・ドア）", desc: "ガラス張りの店舗・テナント" },
  { id: "front", label: "店先・歩道", desc: "入口の前に置きたい" },
  { id: "road", label: "駐車場・道路際", desc: "車から見つけてほしい" },
  { id: "upper", label: "ビルの2階以上・空中階", desc: "通りから階上の店を知らせたい" },
]
const PURPOSES: { id: Purpose; label: string; desc: string }[] = [
  { id: "name", label: "店名・業種を知らせたい", desc: "まずは“ここに店がある”を" },
  { id: "night", label: "夜も目立たせたい", desc: "夜間営業・暗い通り" },
  { id: "promo", label: "販促・キャンペーンを告知", desc: "ランチ・セール・募集など" },
  { id: "premium", label: "高級感・ブランド感を出したい", desc: "サロン・クリニック・オフィス" },
]
const BUDGETS: { id: Budget; label: string; rank: number }[] = [
  { id: "b1", label: "〜5万円", rank: 1 },
  { id: "b2", label: "5〜15万円", rank: 2 },
  { id: "b3", label: "15〜30万円", rank: 3 },
  { id: "b4", label: "30万円〜", rank: 4 },
]

type Rule = { places: Place[]; purposes: Purpose[]; minBudget: number; reason: Partial<Record<Place | Purpose, string>> }

const RULES: Record<string, Rule> = {
  "plate-sign": {
    places: ["wall", "road"],
    purposes: ["name", "promo"],
    minBudget: 1,
    reason: { wall: "壁面に店名を出す定番。製作6,800円〜、施工込みでも4万円前後から", name: "店名・業種・営業時間を一枚で伝えられる", road: "駐車場の入口や壁面の案内板にも" },
  },
  "acrylic-sign": {
    places: ["wall", "glass"],
    purposes: ["premium", "name"],
    minBudget: 2,
    reason: { premium: "透明感のある素材で上品な印象。サロン・クリニックに人気", wall: "入口脇の壁に取り付ける表札タイプの看板に" },
  },
  "karup-letter": {
    places: ["wall"],
    purposes: ["name", "premium"],
    minBudget: 2,
    reason: { wall: "壁に立体文字を浮かせて取り付け。6文字で約4万円〜と立体文字では最も手頃", premium: "影が出る立体文字は、プレート看板より一段上の印象に" },
  },
  "stainless-letter": {
    places: ["wall"],
    purposes: ["premium"],
    minBudget: 2,
    reason: { premium: "金属の質感で高級感。オフィス・ブランド店舗の定番", wall: "エントランスの壁面に" },
  },
  "channel-letter": {
    places: ["wall", "upper"],
    purposes: ["night", "premium"],
    minBudget: 3,
    reason: { night: "文字そのものがLEDで光るので、夜の通りで圧倒的に目立つ", upper: "ビルの上階でも遠くから読める", premium: "フレームレスの正面発光は上質な印象" },
  },
  "projecting-sign": {
    places: ["upper", "wall"],
    purposes: ["night", "name"],
    minBudget: 1,
    reason: { upper: "壁から突き出すので、通りを歩く人の目線に入る。2階以上の店舗には必須", night: "LED内照タイプなら夜も明るく、25,190円〜と手頃", name: "通りの先から“店の存在”を知らせる" },
  },
  "window-sign": {
    places: ["glass", "upper"],
    purposes: ["name", "promo", "premium"],
    minBudget: 1,
    reason: { glass: "ガラス面に貼るだけで看板に。3,300円/m²〜と最も低コスト", promo: "季節ごとに貼り替えてキャンペーン告知に", premium: "すりガラス調で目隠しと上品さを両立", upper: "窓を使って上階の店名を知らせる" },
  },
  "stand-sign": {
    places: ["front"],
    purposes: ["promo", "night", "name"],
    minBudget: 1,
    reason: { front: "店先に置くだけ。工事不要で届いた日から使える", promo: "メニュー・価格・限定情報で入店の最後の一押し", night: "LED電飾スタンドなら夜も光る" },
  },
  "storefront-banner": {
    places: ["wall", "front"],
    purposes: ["promo", "name"],
    minBudget: 1,
    reason: { wall: "壁面やひさしにロープで固定。7,040円〜と工事不要", promo: "オープン告知・季節限定の訴求に", front: "店先の存在感を一気に上げる" },
  },
  "original-nobori": {
    places: ["front", "road"],
    purposes: ["promo"],
    minBudget: 1,
    reason: { promo: "“今やっていること”を遠くから知らせる。1枚1,562円〜", front: "店先に3本並べるだけで目を引く", road: "駐車場や道路際で走る車の目を引く" },
  },
  "freestanding-sign": {
    places: ["road"],
    purposes: ["name", "night"],
    minBudget: 2,
    reason: { road: "道路際に建てて車から見つけてもらう。駐車場のある店舗の“目印”", night: "LED内照やスポットライトで夜も目印に", name: "建物より手前で店の存在を知らせる" },
  },
}

function recommend(place: Place, purpose: Purpose, budget: Budget) {
  const rank = BUDGETS.find((b) => b.id === budget)?.rank ?? 2
  return signTypes
    .filter((s) => s.ready && RULES[s.slug])
    .map((s) => {
      const r = RULES[s.slug]
      let score = 0
      if (r.places.includes(place)) score += r.places[0] === place ? 4 : 3
      if (r.purposes.includes(purpose)) score += r.purposes[0] === purpose ? 3 : 2
      score += rank >= r.minBudget ? 1 : -3
      const reason = r.reason[place] ?? r.reason[purpose] ?? s.desc
      return { s, score, reason }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}

function OptionButton({ active, label, desc, onClick }: { active: boolean; label: string; desc?: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex w-full items-start justify-between gap-3 rounded-2xl p-4 text-left ring-1 transition-colors ${
        active ? "bg-secondary ring-2 ring-primary" : "bg-card ring-border hover:bg-muted/60"
      }`}
    >
      <span>
        <span className="block font-bold text-primary">{label}</span>
        {desc && <span className="mt-0.5 block text-xs text-muted-foreground">{desc}</span>}
      </span>
      {active && <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />}
    </button>
  )
}

export function DiagnosisQuiz() {
  const [place, setPlace] = useState<Place | null>(null)
  const [purpose, setPurpose] = useState<Purpose | null>(null)
  const [budget, setBudget] = useState<Budget | null>(null)
  const [done, setDone] = useState(false)

  const results = useMemo(() => (place && purpose && budget ? recommend(place, purpose, budget) : []), [place, purpose, budget])
  const ready = Boolean(place && purpose && budget)

  const summary = () =>
    [
      `設置場所: ${PLACES.find((p) => p.id === place)?.label ?? ""}`,
      `目的: ${PURPOSES.find((p) => p.id === purpose)?.label ?? ""}`,
      `予算: ${BUDGETS.find((b) => b.id === budget)?.label ?? ""}`,
    ].join("／")

  const showResult = () => {
    setDone(true)
    trackEvent("diagnosis_complete", { place: place ?? "", purpose: purpose ?? "", budget: budget ?? "", top: results[0]?.s.slug ?? "" })
    requestAnimationFrame(() => document.getElementById("diagnosis-result")?.scrollIntoView({ behavior: "smooth", block: "start" }))
  }

  const reset = () => {
    setPlace(null)
    setPurpose(null)
    setBudget(null)
    setDone(false)
    document.getElementById("diagnosis")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div id="diagnosis" className="scroll-mt-24">
      <div className="grid gap-5 lg:grid-cols-3">
        <fieldset className="rounded-3xl bg-card p-5 ring-1 ring-border md:p-6">
          <legend className="sr-only">設置場所</legend>
          <p className="flex items-center gap-2 font-black text-primary">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-black text-accent-foreground">1</span>
            看板を付けたい場所は？
          </p>
          <div className="mt-4 space-y-2">
            {PLACES.map((p) => (
              <OptionButton key={p.id} active={place === p.id} label={p.label} desc={p.desc} onClick={() => { setPlace(p.id); setDone(false) }} />
            ))}
          </div>
        </fieldset>
        <fieldset className="rounded-3xl bg-card p-5 ring-1 ring-border md:p-6">
          <legend className="sr-only">目的</legend>
          <p className="flex items-center gap-2 font-black text-primary">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-black text-accent-foreground">2</span>
            いちばんの目的は？
          </p>
          <div className="mt-4 space-y-2">
            {PURPOSES.map((p) => (
              <OptionButton key={p.id} active={purpose === p.id} label={p.label} desc={p.desc} onClick={() => { setPurpose(p.id); setDone(false) }} />
            ))}
          </div>
        </fieldset>
        <fieldset className="rounded-3xl bg-card p-5 ring-1 ring-border md:p-6">
          <legend className="sr-only">予算</legend>
          <p className="flex items-center gap-2 font-black text-primary">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-black text-accent-foreground">3</span>
            ご予算の目安は？
          </p>
          <div className="mt-4 space-y-2">
            {BUDGETS.map((b) => (
              <OptionButton key={b.id} active={budget === b.id} label={b.label} onClick={() => { setBudget(b.id); setDone(false) }} />
            ))}
          </div>
          <button
            type="button"
            disabled={!ready}
            onClick={showResult}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            診断結果を見る
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
          {!ready && <p className="mt-2 text-center text-xs text-muted-foreground">3つの質問に答えると結果が表示されます</p>}
        </fieldset>
      </div>

      {done && results.length > 0 && (
        <div id="diagnosis-result" className="mt-10 scroll-mt-24 rounded-3xl bg-primary p-6 text-primary-foreground md:p-10">
          <p className="text-sm font-bold tracking-widest text-accent">RESULT</p>
          <h3 className="mt-2 text-2xl font-black md:text-3xl">あなたのお店におすすめの看板</h3>
          <p className="mt-2 text-sm text-primary-foreground/70">{summary()}</p>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {results.map(({ s, reason }, i) => (
              <li key={s.slug} className="overflow-hidden rounded-2xl bg-card text-foreground ring-1 ring-border">
                <div className="relative aspect-[4/3] bg-muted">
                  <Image src={s.img} alt={s.alt} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
                  <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-black ${i === 0 ? "bg-accent text-accent-foreground" : "bg-primary/85 text-primary-foreground"}`}>
                    {i === 0 ? "いちばんのおすすめ" : `候補 ${i + 1}`}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-lg font-black text-primary">{s.name}</p>
                  <p className="mt-1 text-xs font-bold text-accent">{s.price}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason}</p>
                  <Link href={s.href} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline">
                    価格と事例を見る <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href={`${ROUTES.contact}?${encodeGenericParams({ signType: results[0].s.name, options: `看板診断 ${summary()}` })}`}
              onClick={() => trackEvent("diagnosis_cta", { top: results[0].s.slug })}
              className="inline-flex min-w-[240px] items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              この結果で見積もりを依頼する
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <LineButton label="LINEで写真を送って相談" location="diagnosis-result" className="min-w-[240px]" />
            <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-foreground/80 underline-offset-4 hover:underline">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              もう一度診断する
            </button>
          </div>
          <p className="mt-4 text-center text-xs text-primary-foreground/60">診断結果は目安です。写真を送っていただければ、建物に合わせて具体的にご提案します。</p>
        </div>
      )}
    </div>
  )
}

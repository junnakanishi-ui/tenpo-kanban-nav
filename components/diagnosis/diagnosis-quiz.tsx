"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "@/components/site/link"
import { ArrowRight, Check, RotateCcw } from "lucide-react"
import { signTypes } from "@/data/signTypes"
import { getPriceRow } from "@/data/price-guide"
import { Jp } from "@/components/site/jp"
import { LineButton } from "@/components/site/line-button"
import { trackEvent } from "@/lib/analytics"
import { encodeGenericParams } from "@/lib/simulator-params"
import { ROUTES } from "@/lib/routes"

type Place = "wall" | "glass" | "front" | "road" | "upper"
type Purpose = "name" | "night" | "promo" | "premium"
type Budget = "b1" | "b2" | "b3" | "b4"

const ST = "/images/sign-types"

const PLACES: { id: Place; label: string; desc: string; img: string }[] = [
  { id: "wall", label: "建物の壁面・入口の上", desc: "正面の壁に店名を出したい", img: `${ST}/plate-sign/hero/hero-03-ramen.jpg` },
  { id: "glass", label: "ガラス面（窓・ドア）", desc: "ガラス張りの店舗・テナント", img: `${ST}/window-sign/gallery-hidamari.jpg` },
  { id: "front", label: "店先・歩道", desc: "入口の前に置きたい", img: `${ST}/stand-sign/scene-nail.jpg` },
  { id: "road", label: "駐車場・道路際", desc: "車から見つけてほしい", img: "/images/explain/scene/pole-parking.jpg" },
  { id: "upper", label: "ビルの2階以上・空中階", desc: "通りから上の階のお店を知らせたい", img: `${ST}/projecting-sign/scene-juku.jpg` },
]
const PURPOSES: { id: Purpose; label: string; desc: string; img: string }[] = [
  { id: "name", label: "店名・業種を知らせたい", desc: "まずは“ここに店がある”を", img: "/images/explain/dress/plate-sign-day.webp" },
  { id: "night", label: "夜も目立たせたい", desc: "夜間営業・暗い通り", img: `${ST}/led-sign.jpg` },
  { id: "promo", label: "販促・キャンペーンを告知", desc: "ランチ・セール・募集など", img: "/images/explain/scene/nobori-lunch.jpg" },
  { id: "premium", label: "高級感・ブランド感を出したい", desc: "サロン・クリニック・オフィス", img: `${ST}/stainless-letter/scene-clinic.jpg` },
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
  "led-sign": {
    places: ["wall", "road", "upper"],
    purposes: ["night", "name"],
    minBudget: 2,
    reason: { night: "看板の面がまるごと光るので、暗い時間も営業中だと伝わる", wall: "入口の上で店名を大きく光らせられる。約8万円〜", road: "夜の道路からも見つけてもらえる", upper: "暗い時間も、上の階のお店に気づいてもらえる" },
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

function OptionButton({ active, label, desc, img, onClick }: { active: boolean; label: string; desc?: string; img?: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-h-14 w-full items-center gap-3 rounded-2xl text-left sm:gap-3.5 ring-1 transition-colors ${img ? "p-2 pr-3.5" : "px-4 py-3"} ${
        active ? "bg-secondary ring-2 ring-primary" : "bg-card ring-primary/20 hover:ring-primary"
      }`}
    >
      {img && (
        <span className="relative block h-[72px] w-[84px] shrink-0 sm:h-[76px] sm:w-[100px] overflow-hidden rounded-xl bg-muted">
          <Image src={img} alt="" fill sizes="100px" className="object-cover" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-bold leading-snug text-primary">
          <Jp>{label}</Jp>
        </span>
        {desc && <span className="mt-0.5 block text-[15px] leading-[1.6] text-foreground"><Jp>{desc}</Jp></span>}
      </span>
      <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${active ? "bg-primary text-primary-foreground" : "ring-2 ring-inset ring-primary/20"}`}>
        {active && <Check className="h-[18px] w-[18px]" strokeWidth={3} />}
      </span>
    </button>
  )
}

function Question({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="flex items-center gap-3 text-xl font-black leading-snug text-primary md:text-[1.375rem]">
        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-lg leading-none tracking-normal text-accent-foreground">{n}</span>
        {title}
      </legend>
      <div className="mt-4 space-y-2.5">{children}</div>
    </fieldset>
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
      <div className="grid gap-x-8 gap-y-11 lg:grid-cols-3">
        <Question n={1} title="どこに付けたいですか？">
          {PLACES.map((p) => (
            <OptionButton key={p.id} active={place === p.id} label={p.label} desc={p.desc} img={p.img} onClick={() => { setPlace(p.id); setDone(false) }} />
          ))}
        </Question>
        <Question n={2} title="いちばんの目的は？">
          {PURPOSES.map((p) => (
            <OptionButton key={p.id} active={purpose === p.id} label={p.label} desc={p.desc} img={p.img} onClick={() => { setPurpose(p.id); setDone(false) }} />
          ))}
        </Question>
        <Question n={3} title="ご予算は？">
          {BUDGETS.map((b) => (
            <OptionButton key={b.id} active={budget === b.id} label={b.label} onClick={() => { setBudget(b.id); setDone(false) }} />
          ))}
          <div className="pt-3">
            <button
              type="button"
              disabled={!ready}
              onClick={showResult}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-lg font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-primary/10 disabled:text-primary disabled:shadow-none"
            >
              おすすめの看板を見る
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
            {!ready && <p className="mt-2.5 text-[15px] leading-[1.7] text-foreground">3つとも選ぶと、押せるようになります。</p>}
          </div>
        </Question>
      </div>

      {done && results.length > 0 && (
        <div id="diagnosis-result" className="mt-12 scroll-mt-24 rounded-3xl bg-primary p-5 text-primary-foreground md:mt-14 md:p-10">
          <h3 className="text-[1.625rem] font-black leading-[1.4] md:text-[2rem]">
            <Jp>あなたのお店には、この看板がおすすめです</Jp>
          </h3>
          <p className="mt-2 text-base leading-[1.8] text-primary-foreground/95">{summary()}</p>
          <ol className="mt-7 grid gap-x-6 gap-y-9 md:grid-cols-3">
            {results.map(({ s, reason }, i) => (
              <li key={s.slug}>
                <Link href={s.href} className="group block">
                  <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-muted">
                    <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1280px) 350px, (min-width: 768px) 30vw, 88vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <span className={`absolute left-3 top-3 rounded-full px-3.5 py-1.5 text-[15px] font-bold leading-none ${i === 0 ? "bg-accent text-accent-foreground" : "bg-white text-[#12233f]"}`}>
                      {i === 0 ? "いちばんのおすすめ" : "こちらも合います"}
                    </span>
                  </span>
                  <span className="mt-4 block text-xl font-black leading-snug md:text-[1.375rem]">{s.name}</span>
                  <span className="mt-1 block text-lg font-black text-accent">{getPriceRow(s.slug)?.from ?? s.price}</span>
                  <span className="mt-1.5 block text-base leading-[1.8] text-primary-foreground/95"><Jp>{reason}</Jp></span>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-base font-bold underline underline-offset-4">
                    価格と写真を見る
                    <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-9 border-t border-white/20 pt-7">
            <p className="text-lg font-black leading-snug md:text-xl">
              <Jp>写真を送っていただければ、建物に合わせて大きさと金額をお出しします。</Jp>
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={`${ROUTES.contact}?${encodeGenericParams({ signType: results[0].s.name, options: `看板診断 ${summary()}` })}`}
                data-loc={`diagnosis:${results[0].s.slug}`}
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                この結果で見積もりを頼む
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
              </Link>
              <LineButton label="LINEで写真を送る" location="diagnosis-result" className="min-h-[3.25rem]" />
              <button type="button" onClick={reset} className="inline-flex min-h-11 items-center justify-center gap-2 px-2 text-base font-bold underline underline-offset-4">
                <RotateCcw className="h-[18px] w-[18px]" aria-hidden="true" />
                もう一度えらぶ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

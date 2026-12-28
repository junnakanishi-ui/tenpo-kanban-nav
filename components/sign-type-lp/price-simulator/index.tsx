"use client"

import { useMemo, useState } from "react"
import { DESIGN_OPTIONS, toTaxIncluded } from "@/data/pricing-rules"
import { calcSimulator } from "@/lib/price-simulator/calc"
import { encodeSimulatorParams } from "@/lib/simulator-params"
import { DesignStep, type DesignState } from "@/components/sign-type-lp/simulator/design-step"
import { SizeScale } from "@/components/sign-type-lp/simulator/size-scale"
import {
  ChipOptions,
  CountInput,
  extraFee,
  PhotoCheck,
  PhotoOptions,
  ResultPanel,
  SimulatorShell,
  Step,
  SubLabel,
  yen,
  type Choice,
} from "@/components/sign-type-lp/simulator/ui"

const HINT = "/images/explain/hint"
const EDGE_FEE = 800
const HOLE_FEE = 800

const PRESETS = [
  { value: "600x450", label: "60×45cm", text: "入口の横に" },
  { value: "900x600", label: "90×60cm", text: "壁の案内や駐車場に" },
  { value: "1200x900", label: "120×90cm", text: "壁に大きめに" },
  { value: "1800x450", label: "180×45cm", text: "入口の上に、細長く" },
  { value: "1800x900", label: "180×90cm", text: "建物の壁やフェンスに" },
  { value: "3600x900", label: "360×90cm", text: "お店の正面に" },
] as const

type Edge = "加工なし" | "角R加工" | "シート巻き込み"
type Light = "不要" | "最適なものを提案" | "アームライト" | "アドビュー"

/** 照明の金額（税抜）。アドビューは通販のいちばん短いもの（税込45,540円）に合わせる */
const LIGHT_FEE: Record<Light, number> = { 不要: 0, 最適なものを提案: 0, アームライト: 20000, アドビュー: 41400 }

const NOTES = [
  "送料は別途です（大きさと届け先で変わります）。",
  "取り付け費は、高さや壁の種類、足場や高所作業車が必要かどうかで変わります。",
  "照明の金額は、機種や電気工事の有無で変わります。",
  "大きさがはっきりしなくても大丈夫です。写真とだいたいの寸法で見積もり、正確な採寸は現地調査（基本無料）でもお受けします。",
]

/** 全角の数字や「．」も受け取れるようにそろえる */
const toHalf = (raw: string) => raw.replace(/[０-９．]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xfee0)).replace(/[^0-9.]/g, "")

/** 入力欄の cm を、計算で使う mm に直す（20m まで） */
function toMm(text: string): number {
  const n = parseFloat(text)
  return Number.isNaN(n) ? 0 : Math.min(Math.round(n * 10), 20000)
}

const cm = (mm: number) => String(mm / 10)

/** 大きさの入力欄。お店の人はメジャーで測るので cm で入れてもらい、値は mm で持つ */
function SizeField({ label, value, fallback, onChange }: { label: string; value: number; fallback: number; onChange: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <label className="block">
      <span className="block text-[15px] font-bold text-primary md:text-base">{label}</span>
      <span className="mt-1.5 flex items-center gap-2">
        <input
          type="text"
          inputMode="decimal"
          value={draft ?? cm(value)}
          onChange={(e) => {
            const text = toHalf(e.target.value)
            setDraft(text)
            onChange(toMm(text))
          }}
          onBlur={() => {
            setDraft(null)
            if (value === 0) onChange(fallback)
          }}
          className="h-14 w-full min-w-0 rounded-xl bg-card px-4 text-xl font-black tabular-nums text-primary ring-1 ring-[#b9c5d3] focus:outline-none focus:ring-[3px] focus:ring-primary"
        />
        <span className="shrink-0 text-base font-bold text-primary">cm</span>
      </span>
    </label>
  )
}

export function PriceSimulator() {
  const [width, setWidth] = useState(900)
  const [height, setHeight] = useState(600)
  const [qty, setQty] = useState(1)
  const [edge, setEdge] = useState<Edge>("加工なし")
  const [hole, setHole] = useState(false)
  const [light, setLight] = useState<Light>("不要")
  const [design, setDesign] = useState<DesignState>({ value: DESIGN_OPTIONS[0].value, cost: DESIGN_OPTIONS[0].cost })
  const [choice, setChoice] = useState<Choice>("only")

  const result = useMemo(
    () =>
      calcSimulator({
        width: width || 900,
        height: height || 600,
        qty,
        designCost: design.cost,
        lightCost: LIGHT_FEE[light],
        finishCost: (hole ? HOLE_FEE : 0) + (edge === "加工なし" ? 0 : EDGE_FEE),
      }),
    [width, height, qty, design, light, hole, edge]
  )

  const finish = [hole ? "穴あけ加工" : "", edge === "加工なし" ? "" : edge].filter(Boolean).join(" + ") || "加工なし"
  const amount = choice === "install" ? result.installTotalInTax : result.onlyTotalInTax
  const from = design.cost > 0 || LIGHT_FEE[light] > 0
  const href = `/contact?${encodeSimulatorParams({
    signType: "プレート看板",
    width: width || 900,
    height: height || 600,
    qty,
    design: design.value,
    finish,
    light,
    choice: choice === "install" ? "製作＋施工" : "製作のみ",
    estimatedPrice: amount,
  })}`

  return (
    <SimulatorShell
      total={`${yen(amount)}${choice === "install" || from ? "〜" : ""}`}
      result={
        <ResultPanel
          location="sim-plate"
          rows={[
            { label: "大きさ", value: `横${cm(width || 900)}×縦${cm(height || 600)}cm` },
            { label: "枚数", value: `${qty}枚` },
            { label: "仕上げ", value: finish },
            { label: "照明", value: light },
            { label: "デザイン", value: design.value },
          ]}
          choice={choice}
          onChoice={setChoice}
          only={result.onlyTotalInTax}
          install={result.installTotalInTax}
          installFee={toTaxIncluded(result.installFee)}
          onlyFrom={from}
          href={href}
          notes={NOTES}
        />
      }
    >
      <Step title="大きさと枚数を選ぶ" lead="よく使われる大きさから選べます。ぴったりの寸法も入れられます。">
        <ChipOptions
          name="plate-size"
          legend="よく使われる大きさ"
          options={PRESETS}
          value={`${width}x${height}`}
          onChange={(v) => {
            const [w, h] = v.split("x").map(Number)
            setWidth(w)
            setHeight(h)
          }}
        />
        <div className="grid grid-cols-2 gap-3 pt-1 sm:gap-4">
          <SizeField label="よこ" value={width} fallback={900} onChange={setWidth} />
          <SizeField label="たて" value={height} fallback={600} onChange={setHeight} />
        </div>
        {Math.max(width, height) > 10000 && (
          <p role="status" className="text-[15px] font-bold leading-[1.7] text-primary md:text-base">
            10mを超えています。単位はcmです（1800mmなら「180」）。
          </p>
        )}
        <SizeScale w={width} h={height} />
        <SubLabel>枚数</SubLabel>
        <CountInput label="枚数" value={qty} unit="枚" max={999} onChange={setQty} />
      </Step>

      <Step title="ふちの仕上げを選ぶ" lead="迷ったら「加工なし」で大丈夫です。あとから変えられます。">
        <PhotoOptions<Edge>
          name="plate-edge"
          legend="ふちの仕上げ"
          options={[
            { value: "加工なし", label: "加工なし", text: "四角いまま。いちばん手軽", image: { src: `${HINT}/none.webp`, alt: "角もふちも加工していないプレート看板の角" } },
            { value: "角R加工", label: "角を丸くする（角R）", text: "やわらかい印象に。手が当たっても安心", extra: extraFee(EDGE_FEE), image: { src: `${HINT}/round.webp`, alt: "角を丸くしたプレート看板" } },
            { value: "シート巻き込み", label: "ふちまで包む（巻き込み）", text: "切り口が見えず、横から見てもきれい", extra: extraFee(EDGE_FEE), image: { src: `${HINT}/wrap.webp`, alt: "印刷したシートでふちまで包んだプレート看板" } },
          ]}
          value={edge}
          onChange={setEdge}
        />
        <PhotoCheck
          option={{ value: "hole", label: "取り付け用の穴をあける", text: "届いたらネジで留めるだけ。ふちの仕上げと一緒に選べます", extra: extraFee(HOLE_FEE), image: { src: `${HINT}/hole.webp`, alt: "ネジ穴をあけたプレート看板。1つはネジで留めてある" } }}
          checked={hole}
          onChange={setHole}
        />
      </Step>

      <Step title="夜も見せるなら、照明を選ぶ" lead="プレート看板は自分では光りません。暗くなってからも営業するお店は、外から照らすのがおすすめです。">
        <ChipOptions<Light>
          name="plate-light"
          legend="照明"
          cols={2}
          options={[
            { value: "不要", label: "照明はいらない" },
            { value: "最適なものを提案", label: "おまかせで提案してほしい" },
          ]}
          value={light}
          onChange={setLight}
        />
        <PhotoOptions<Light>
          name="plate-light"
          legend="照明の種類"
          cols={2}
          options={[
            { value: "アームライト", label: "アームライト", text: "腕の先から照らす、お店らしい雰囲気の照明", extra: extraFee(LIGHT_FEE["アームライト"], true), image: { src: `${HINT}/arm.webp`, alt: "看板の上から2灯のアームライトで照らした夜のプレート看板" } },
            { value: "アドビュー", label: "アドビュー", text: "出っぱりが少ない細長い照明。駐車場の料金表でもおなじみ", extra: extraFee(LIGHT_FEE["アドビュー"], true), image: { src: `${HINT}/adview.webp`, alt: "看板の上のふちに付けた、細長い照明で照らした夜のプレート看板" } },
          ]}
          value={light}
          onChange={setLight}
        />
      </Step>

      <DesignStep value={design} onChange={setDesign} />
    </SimulatorShell>
  )
}

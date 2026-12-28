"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { DESIGN_OPTIONS, INSTALL_FEE_DEFAULT, toTaxIncluded } from "@/data/pricing-rules"
import { KARUP_COLOR_IMAGES, KARUP_FINISH_SHOWCASE } from "@/data/sign-types/karup-letter"
import {
  calcKarup,
  KARUP_CHAR_TYPES,
  KARUP_COLORS,
  KARUP_FINISHES,
  KARUP_HEIGHT_MAX,
  KARUP_HEIGHT_MIN,
  KARUP_SIM_NOTES,
  type Finish,
  type KarupCalcInput,
  type KarupCharType,
  type KarupColor,
  type Thickness,
} from "@/data/simulators/karup-letter"
import { encodeKarupParams } from "@/lib/simulator-params"
import { DesignStep, type DesignState } from "@/components/sign-type-lp/simulator/design-step"
import { SizeScale } from "@/components/sign-type-lp/simulator/size-scale"
import {
  ChipOptions,
  CountInput,
  Note,
  PhotoOptions,
  ResultPanel,
  SimulatorShell,
  Step,
  SubLabel,
  yen,
  type Choice,
} from "@/components/sign-type-lp/simulator/ui"

const COLOR_TEXT: Record<KarupColor, string> = {
  white: "つや有り。明るく清潔な印象",
  black: "つや消し。落ち着いた高級感",
}

const FINISH_LABEL: Record<Finish, { label: string; text: string; tag?: string }> = {
  sheet: { label: "表に色を貼る（シート）", text: "表の面だけ好きな色に。色数が豊富", tag: "定番" },
  raw: { label: "そのまま（素地）", text: "白か黒のまま。いちばん手頃" },
  paint: { label: "横まで塗る（塗装）", text: "表も横も好きな色。高級感が出る" },
}

const HEIGHTS = [100, 150, 200, 300, 400, 500] as const

export function PriceSimulator() {
  const [color, setColor] = useState<KarupColor>("white")
  const [charHeight, setCharHeight] = useState(200)
  const [charType, setCharType] = useState<KarupCharType>("english")
  const [charCount, setCharCount] = useState(6)
  const [thickness, setThickness] = useState<Thickness>("20mm")
  const [finish, setFinish] = useState<Finish>("sheet")
  const [design, setDesign] = useState<DesignState>({ value: DESIGN_OPTIONS[0].value, cost: DESIGN_OPTIONS[0].cost })
  const [choice, setChoice] = useState<Choice>("only")

  const input: KarupCalcInput = { color, charType, charHeight, charCount, thickness, finish, designCost: design.cost }
  const result = useMemo(() => calcKarup(input), [color, charType, charHeight, charCount, thickness, finish, design]) // eslint-disable-line react-hooks/exhaustive-deps
  /** もとにする選び方とくらべた差額（税込）。「＋¥1,320」「−¥8,800」の形で返す */
  const diffFrom = (from: Partial<KarupCalcInput>, to: Partial<KarupCalcInput>) => {
    const diff = calcKarup({ ...input, ...to }).onlyTotalInTax - calcKarup({ ...input, ...from }).onlyTotalInTax
    return diff === 0 ? undefined : `${diff > 0 ? "＋" : "−"}${yen(Math.abs(diff))}`
  }

  const colorName = KARUP_COLORS.find((c) => c.id === color)?.name ?? ""
  const charTypeName = KARUP_CHAR_TYPES.find((c) => c.id === charType)?.name ?? ""
  const finishName = KARUP_FINISHES.find((f) => f.id === finish)?.name ?? ""
  const amount = choice === "install" ? result.installTotalInTax : result.onlyTotalInTax
  const from = design.cost > 0 || finish === "paint"
  const href = `/contact?${encodeKarupParams({
    signType: "カルプ文字",
    material: colorName,
    charHeight,
    charCount,
    charType: charTypeName,
    thickness,
    finish: finishName,
    design: design.value,
    choice: choice === "install" ? "製作＋施工" : "製作のみ",
    estimatedPrice: amount,
  })}`

  return (
    <SimulatorShell
      total={`${yen(amount)}${choice === "install" || from ? "〜" : ""}`}
      result={
        <ResultPanel
          location="sim-karup"
          rows={[
            { label: "もとの色", value: colorName },
            { label: "文字の高さ", value: `${charHeight / 10}cm` },
            { label: "文字の種類", value: charTypeName },
            { label: "文字の数", value: `${charCount}文字` },
            { label: "文字の厚み", value: thickness },
            { label: "仕上げ", value: finishName },
            { label: "デザイン", value: design.value },
          ]}
          choice={choice}
          onChoice={setChoice}
          only={result.onlyTotalInTax}
          install={result.installTotalInTax}
          installFee={toTaxIncluded(INSTALL_FEE_DEFAULT)}
          onlyFrom={from}
          href={href}
          notes={KARUP_SIM_NOTES}
        />
      }
    >
      <Step title="もとの色を選ぶ" lead="カルプ文字は、白か黒の軽い発泡素材を切り抜いて作ります。">
        <PhotoOptions<KarupColor>
          name="karup-color"
          legend="もとの色"
          cols={2}
          options={KARUP_COLORS.map((c) => ({ value: c.id, label: c.name, text: COLOR_TEXT[c.id], extra: diffFrom({ color: "white" }, { color: c.id }), image: { src: KARUP_COLOR_IMAGES[c.id].imagePath, alt: KARUP_COLOR_IMAGES[c.id].imageAlt } }))}
          value={color}
          onChange={setColor}
        />
      </Step>

      <Step title="文字の高さと数を選ぶ" lead="入口の上に付ける店名なら、高さ20〜30cmがよく選ばれます。">
        <ChipOptions<number>
          name="karup-height"
          legend="文字の高さ"
          options={HEIGHTS.map((h) => ({ value: h, label: `高さ${h / 10}cm` }))}
          value={charHeight}
          onChange={setCharHeight}
        />
        <label className="block pt-1">
          <span className="flex items-baseline justify-between gap-3">
            <span className="text-[15px] font-bold text-primary md:text-base">細かく決める</span>
            <span className="text-xl font-black tabular-nums text-primary">{charHeight / 10}cm</span>
          </span>
          <input
            type="range"
            min={KARUP_HEIGHT_MIN}
            max={KARUP_HEIGHT_MAX}
            step={50}
            value={charHeight}
            onChange={(e) => setCharHeight(Number(e.target.value))}
            className="mt-2 h-8 w-full cursor-pointer accent-[#0F2742]"
            aria-label="文字の高さ（10cmから90cm）"
          />
          <span className="flex justify-between text-[15px] text-foreground">
            <span>10cm</span>
            <span>90cm</span>
          </span>
        </label>
        <SubLabel>文字の種類</SubLabel>
        <ChipOptions<KarupCharType>
          name="karup-char-type"
          legend="文字の種類"
          cols={2}
          options={[
            { value: "english", label: "ローマ字・数字", text: "CAFE、SALON 24 など" },
            { value: "kanji", label: "漢字・かな", text: "両方まざる店名は、こちらで計算", extra: diffFrom({ charType: "english" }, { charType: "kanji" }) },
          ]}
          value={charType}
          onChange={setCharType}
        />
        <SubLabel>文字の数</SubLabel>
        <CountInput label="文字の数" value={charCount} unit="文字" onChange={setCharCount} />
        <SizeScale h={charHeight} letters={charCount} />
      </Step>

      <Step title="文字の厚みを選ぶ" lead="厚いほど影がはっきり出て、遠くからも目立ちます。">
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-secondary sm:aspect-[2/1]">
          <Image src="/images/sign-types/karup-letter/spec/spec-thickness.jpg" alt="厚み10mm・20mm・30mmのカルプ文字をならべてくらべた写真" fill sizes="(min-width: 1024px) 700px, 90vw" className="object-cover" />
        </div>
        <ChipOptions<Thickness>
          name="karup-thickness"
          legend="文字の厚み"
          options={[
            { value: "10mm", label: "10mm", text: "すっきり。店内や小さな文字に" },
            { value: "20mm", label: "20mm", text: "定番。多くの店舗におすすめ" },
            { value: "30mm", label: "30mm", text: "存在感たっぷり。遠くからも" },
          ]}
          value={thickness}
          onChange={setThickness}
        />
      </Step>

      <Step title="仕上げを選ぶ" lead="ロゴの色に合わせるなら、シートか塗装がおすすめです。">
        <PhotoOptions<Finish>
          name="karup-finish"
          legend="仕上げ"
          options={KARUP_FINISHES.map((f) => {
            const photo = KARUP_FINISH_SHOWCASE.find((s) => s.id === f.id)
            return { value: f.id, ...FINISH_LABEL[f.id], extra: f.id === "paint" ? "＋お見積もり" : diffFrom({ finish: "sheet" }, { finish: f.id }), image: photo ? { src: photo.imagePath, alt: photo.imageAlt } : undefined }
          })}
          value={finish}
          onChange={setFinish}
        />
        <Note>差額は、いま選んでいる大きさと文字数で計算しています。横まで塗る仕上げは、色と形で追加の金額が変わるので、見積もりでお知らせします。</Note>
      </Step>

      <DesignStep value={design} onChange={setDesign} />
    </SimulatorShell>
  )
}

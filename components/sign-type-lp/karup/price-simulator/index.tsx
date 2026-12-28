"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { DESIGN_OPTIONS, INSTALL_FEE_DEFAULT, toTaxIncluded } from "@/data/pricing-rules"
import { KARUP_COLOR_IMAGES, KARUP_FINISH_SHOWCASE } from "@/data/sign-types/karup-letter"
import { calcKarup, KARUP_COLORS, KARUP_FINISHES, KARUP_SIM_NOTES, type Finish, type KarupColor, type Thickness } from "@/data/simulators/karup-letter"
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

const FINISH_LABEL: Record<Finish, { label: string; text: string }> = {
  raw: { label: "そのまま（素地）", text: "白か黒のまま。いちばん手頃" },
  sheet: { label: "表に色を貼る（シート）", text: "表の面だけ好きな色に。色数が豊富" },
  paint: { label: "横まで塗る（塗装）", text: "表も横も好きな色。高級感が出る" },
}

const HEIGHTS = [100, 150, 200, 300, 400, 500] as const

export function PriceSimulator() {
  const [color, setColor] = useState<KarupColor>("white")
  const [charHeight, setCharHeight] = useState(200)
  const [charCount, setCharCount] = useState(3)
  const [thickness, setThickness] = useState<Thickness>("20mm")
  const [finish, setFinish] = useState<Finish>("raw")
  const [design, setDesign] = useState<DesignState>({ value: DESIGN_OPTIONS[0].value, cost: DESIGN_OPTIONS[0].cost })
  const [choice, setChoice] = useState<Choice>("only")

  const base = { charHeight, charCount, thickness, designCost: design.cost, withInstall: choice === "install" }
  const result = useMemo(() => calcKarup({ ...base, finish }), [charHeight, charCount, thickness, finish, design, choice]) // eslint-disable-line react-hooks/exhaustive-deps
  /** 「そのまま」とくらべた、仕上げの追加料金（税込） */
  const finishExtra = (f: Finish) => {
    const diff = calcKarup({ ...base, finish: f }).onlyTotalInTax - calcKarup({ ...base, finish: "raw" }).onlyTotalInTax
    return diff > 0 ? `＋${yen(diff)}` : undefined
  }

  const colorName = KARUP_COLORS.find((c) => c.id === color)?.name ?? ""
  const finishName = KARUP_FINISHES.find((f) => f.id === finish)?.name ?? ""
  const amount = choice === "install" ? result.installTotalInTax : result.onlyTotalInTax
  const href = `/contact?${encodeKarupParams({
    signType: "カルプ文字",
    material: colorName,
    charHeight,
    charCount,
    thickness,
    finish: finishName,
    design: design.value,
    choice: choice === "install" ? "製作＋施工" : "製作のみ",
    estimatedPrice: amount,
  })}`

  return (
    <SimulatorShell
      total={`${yen(amount)}${choice === "install" ? "〜" : ""}`}
      result={
        <ResultPanel
          location="sim-karup"
          rows={[
            { label: "もとの色", value: colorName },
            { label: "文字の高さ", value: `${charHeight}mm` },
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
          onlyFrom={design.cost > 0}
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
          options={KARUP_COLORS.map((c) => ({ value: c.id, label: c.name, text: COLOR_TEXT[c.id], image: { src: KARUP_COLOR_IMAGES[c.id].imagePath, alt: KARUP_COLOR_IMAGES[c.id].imageAlt } }))}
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
            min={50}
            max={600}
            step={10}
            value={charHeight}
            onChange={(e) => setCharHeight(Number(e.target.value))}
            className="mt-2 h-8 w-full cursor-pointer accent-[#0F2742]"
            aria-label="文字の高さ（5cmから60cm）"
          />
          <span className="flex justify-between text-[15px] text-foreground">
            <span>5cm</span>
            <span>60cm</span>
          </span>
        </label>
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
            return { value: f.id, ...FINISH_LABEL[f.id], extra: finishExtra(f.id), image: photo ? { src: photo.imagePath, alt: photo.imageAlt } : undefined }
          })}
          value={finish}
          onChange={setFinish}
        />
        <Note>追加料金は、いま選んでいる大きさと文字数で計算しています。</Note>
      </Step>

      <DesignStep value={design} onChange={setDesign} />
    </SimulatorShell>
  )
}

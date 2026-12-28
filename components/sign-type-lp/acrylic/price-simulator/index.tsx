"use client"

import { useMemo, useState } from "react"
import { DESIGN_OPTIONS, INSTALL_FEE_DEFAULT, toTaxIncluded } from "@/data/pricing-rules"
import {
  ACRYLIC_SIM_NOTES,
  ACRYLIC_SIZES,
  ACRYLIC_TYPES,
  AVAILABLE_SIZES,
  getAcrylicPrice,
  MOUNT_OPTIONS,
  type AcrylicType,
  type SizeKey,
  type Thickness,
} from "@/data/simulators/acrylic-sign"
import { encodeAcrylicParams } from "@/lib/simulator-params"
import { DesignStep, type DesignState } from "@/components/sign-type-lp/simulator/design-step"
import { SizeScale } from "@/components/sign-type-lp/simulator/size-scale"
import {
  ChipOptions,
  Note,
  PhotoCheck,
  PhotoOptions,
  ResultPanel,
  SimulatorShell,
  Step,
  yen,
  type Choice,
} from "@/components/sign-type-lp/simulator/ui"

const IMG = "/images/sign-types/acrylic-sign"

const TYPE_TEXT: Record<AcrylicType, string> = {
  transparent: "透明感とつや。ロゴもフルカラーで",
  white: "明るく清潔な印象。医院や教室に",
  black: "落ち着いた高級感。バーや美容室に",
}

type Mount = (typeof MOUNT_OPTIONS)[number]

export function PriceSimulator() {
  const [type, setTypeRaw] = useState<AcrylicType>("transparent")
  const [size, setSize] = useState<SizeKey>("300x300")
  const [thickness, setThickness] = useState<Thickness>("3mm")
  const [bevel, setBevel] = useState(false)
  const [mount, setMount] = useState<Mount>(MOUNT_OPTIONS[0])
  const [design, setDesign] = useState<DesignState>({ value: DESIGN_OPTIONS[0].value, cost: DESIGN_OPTIONS[0].cost })
  const [choice, setChoice] = useState<Choice>("only")

  const setType = (next: AcrylicType) => {
    setTypeRaw(next)
    if (!AVAILABLE_SIZES[next].includes(size)) setSize(AVAILABLE_SIZES[next][0])
  }

  const price = useMemo(() => {
    const plain = getAcrylicPrice(type, thickness, size, false) ?? 0
    const cut = getAcrylicPrice(type, thickness, size, true) ?? 0
    // 板の値段は税込、デザイン費と取り付け費は税抜で持っている
    const only = (bevel ? cut : plain) + toTaxIncluded(design.cost)
    return { only, install: only + toTaxIncluded(INSTALL_FEE_DEFAULT), bevelFee: cut - plain }
  }, [type, thickness, size, bevel, design])

  const info = ACRYLIC_SIZES.find((s) => s.key === size) ?? ACRYLIC_SIZES[0]
  const typeName = ACRYLIC_TYPES.find((t) => t.id === type)?.shortName ?? ""
  const amount = choice === "install" ? price.install : price.only
  const href = `/contact?${encodeAcrylicParams({
    signType: "アクリル看板",
    material: typeName,
    width: info.w,
    height: info.h,
    thickness,
    bevel: bevel ? "あり" : "なし",
    mount,
    design: design.value,
    choice: choice === "install" ? "製作＋施工" : "製作のみ",
    estimatedPrice: amount,
  })}`

  return (
    <SimulatorShell
      total={`${yen(amount)}${choice === "install" ? "〜" : ""}`}
      result={
        <ResultPanel
          location="sim-acrylic"
          rows={[
            { label: "板の色", value: typeName },
            { label: "大きさ", value: info.label },
            { label: "板の厚み", value: thickness },
            { label: "ふちの面取り", value: bevel ? "あり" : "なし" },
            { label: "付け方", value: mount },
            { label: "デザイン", value: design.value },
          ]}
          choice={choice}
          onChoice={setChoice}
          only={price.only}
          install={price.install}
          installFee={toTaxIncluded(INSTALL_FEE_DEFAULT)}
          onlyFrom={design.cost > 0}
          href={href}
          notes={ACRYLIC_SIM_NOTES}
        />
      }
    >
      <Step title="板の色を選ぶ" lead="同じデザインでも、板の色で印象が変わります。">
        <PhotoOptions<AcrylicType>
          name="acrylic-type"
          legend="板の色"
          options={ACRYLIC_TYPES.map((t) => ({ value: t.id, label: t.shortName, text: TYPE_TEXT[t.id], image: { src: `${IMG}/types/type-${t.id}.jpg`, alt: `${t.name}の看板` } }))}
          value={type}
          onChange={setType}
        />
      </Step>

      <Step title="大きさを選ぶ" lead="入口の横なら30×30cm前後、少し離れた所からも見せたいなら40×40cm以上が目安です。">
        <ChipOptions<SizeKey>
          name="acrylic-size"
          legend="大きさ"
          options={AVAILABLE_SIZES[type].map((key) => {
            const s = ACRYLIC_SIZES.find((x) => x.key === key) ?? ACRYLIC_SIZES[0]
            return { value: key, label: `${s.w / 10}×${s.h / 10}cm` }
          })}
          value={size}
          onChange={setSize}
        />
        <SizeScale w={info.w} h={info.h} />
        <Note>ここにない大きさも作れます。見積もりのフォームで、ご希望の寸法をお知らせください。</Note>
      </Step>

      <Step title="板の厚みと、ふちの仕上げを選ぶ" lead="厚みがあるほど、光がふちに回って高級感が出ます。">
        <ChipOptions<Thickness>
          name="acrylic-thickness"
          legend="板の厚み"
          cols={2}
          options={[
            { value: "3mm", label: "厚み3mm", text: "軽くて手頃。店内や小さめの看板に" },
            { value: "5mm", label: "厚み5mm", text: "しっかりした存在感。屋外にも" },
          ]}
          value={thickness}
          onChange={setThickness}
        />
        <PhotoCheck
          option={{
            value: "bevel",
            label: "ふちを斜めに削る（面取り）",
            text: "ガラスのようにふちが光り、ぐっと上質に見えます",
            extra: price.bevelFee > 0 ? `＋${yen(price.bevelFee)}` : undefined,
            image: { src: `${IMG}/spec/spec-bevel.jpg`, alt: "ふちを斜めに削って、ガラスのように光るアクリル板の角" },
          }}
          checked={bevel}
          onChange={setBevel}
        />
      </Step>

      <Step title="付け方を選ぶ" lead="金具の費用は、別にお見積もりします。決まっていなければ「相談したい」で大丈夫です。">
        <PhotoOptions<Mount>
          name="acrylic-mount"
          legend="付け方"
          options={[
            { value: "穴あけのみ", label: "穴をあけるだけ", text: "お手持ちのネジで留める", image: { src: `${IMG}/spec/spec-hole.jpg`, alt: "四隅に穴をあけた透明アクリル板" } },
            { value: "飾りキャップ・ポピック希望", label: "飾りキャップで留める", text: "ネジの頭をかくす丸い飾り", image: { src: `${IMG}/spec/spec-flat.jpg`, alt: "四隅を飾りキャップで留めた透明アクリル看板" } },
            { value: "壁から浮かせる立ち上げ金具希望", label: "壁から浮かせて付ける", text: "影が出て、高級感のある付け方", image: { src: `${IMG}/spec/spec-standoff.jpg`, alt: "金具で壁から浮かせて取り付けたアクリル看板" } },
          ]}
          value={mount}
          onChange={setMount}
        />
        <ChipOptions<Mount>
          name="acrylic-mount"
          legend="付け方（そのほか）"
          cols={2}
          options={[
            { value: "不要（自分で取付）", label: "金具はいらない", text: "両面テープなどで自分で付ける" },
            { value: "相談したい", label: "まだわからない・相談したい" },
          ]}
          value={mount}
          onChange={setMount}
        />
      </Step>

      <DesignStep value={design} onChange={setDesign} />
    </SimulatorShell>
  )
}

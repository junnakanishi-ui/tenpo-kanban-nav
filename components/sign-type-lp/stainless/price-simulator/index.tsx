"use client"

import { useMemo, useState } from "react"
import { INSTALL_FEE_DEFAULT, toTaxIncluded } from "@/data/pricing-rules"
import {
  calcStainless,
  getStainlessUnit,
  isSizeAllowed,
  STAINLESS_FINISHES,
  STAINLESS_FINISH_ORDER,
  STAINLESS_SIM_NOTES,
  STAINLESS_SIZE_ORDER,
  STAINLESS_SPACER_PRICE,
  type StainlessFinish,
  type StainlessMounting,
  type StainlessSize,
  type StainlessThickness,
} from "@/data/simulators/stainless-letter"
import { encodeStainlessParams } from "@/lib/simulator-params"
import { SizeScale } from "@/components/sign-type-lp/simulator/size-scale"
import {
  ChipOptions,
  CountInput,
  extraFee,
  Note,
  PhotoOptions,
  ResultPanel,
  SimulatorShell,
  Step,
  SubLabel,
  yen,
  type Choice,
} from "@/components/sign-type-lp/simulator/ui"

const IMG = "/images/sign-types/stainless-letter"
const HINT = "/images/explain/hint"

const FINISH_VIEW: Record<StainlessFinish, { text: string; image: string }> = {
  ヘアライン: { text: "つや消しの定番。傷が目立ちにくい", image: "finish-hairline" },
  鏡面: { text: "鏡のような光沢。高級感をいちばんに", image: "finish-mirror" },
  塗装: { text: "好きな色に。ロゴの色にも合わせられる", image: "finish-paint" },
  チタンゴールド: { text: "豪華な金色。汚れにも強い", image: "finish-titanium-gold" },
}

const SIZE_VIEW: Record<StainlessSize, { label: string; mm: number }> = {
  H80以下: { label: "高さ8cmまで", mm: 80 },
  H100: { label: "高さ10cm", mm: 100 },
  H150: { label: "高さ15cm", mm: 150 },
  H200: { label: "高さ20cm", mm: 200 },
  H300: { label: "高さ30cm", mm: 300 },
  H500: { label: "高さ50cm", mm: 500 },
}

export function PriceSimulator() {
  const [finish, setFinish] = useState<StainlessFinish>("ヘアライン")
  const [paintColor, setPaintColor] = useState("")
  const [mounting, setMountingRaw] = useState<StainlessMounting>("ボルト出し")
  const [size, setSize] = useState<StainlessSize>("H150")
  const [thickness, setThickness] = useState<StainlessThickness>("3mm")
  const [charCount, setCharCount] = useState(5)
  const [spacer, setSpacer] = useState(false)
  const [choice, setChoice] = useState<Choice>("only")

  const tape = mounting === "両面テープ"
  /** 両面テープは、軽くて小さい文字だけ。選べないものは、選べる値に戻す */
  const setMounting = (m: StainlessMounting) => {
    setMountingRaw(m)
    if (m === "両面テープ") {
      setThickness("3mm")
      setSpacer(false)
      if (!isSizeAllowed(m, size)) setSize("H150")
    }
  }

  const input = { finish, mounting, thickness, size, charCount, spacer }
  const only = useMemo(() => calcStainless({ ...input, withInstall: false }), [finish, mounting, thickness, size, charCount, spacer]) // eslint-disable-line react-hooks/exhaustive-deps
  const install = useMemo(() => calcStainless({ ...input, withInstall: true }), [finish, mounting, thickness, size, charCount, spacer]) // eslint-disable-line react-hooks/exhaustive-deps

  const info = STAINLESS_FINISHES.find((f) => f.id === finish)
  const finishName = finish === "塗装" && paintColor.trim() ? `${info?.name ?? finish}（${paintColor.trim()}）` : (info?.name ?? finish)
  const amount = choice === "install" ? install.total : only.total
  const href = `/contact?${encodeStainlessParams({
    signType: "ステンレス切文字",
    finish: finishName,
    mounting,
    thickness,
    size,
    charCount,
    spacer: spacer ? "必要" : "不要",
    choice: choice === "install" ? "製作＋施工" : "製作のみ",
    estimatedPrice: amount,
  })}`

  return (
    <SimulatorShell
      total={only.valid ? `${yen(amount)}${choice === "install" ? "〜" : ""}` : "—"}
      result={
        <ResultPanel
          location="sim-stainless"
          rows={[
            { label: "表面の仕上げ", value: finishName },
            { label: "付け方", value: mounting },
            { label: "文字の高さ", value: SIZE_VIEW[size].label.replace("高さ", "") },
            { label: "文字の数", value: `${charCount}文字` },
            { label: "板の厚み", value: thickness },
            { label: "壁から浮かせる", value: spacer ? "浮かせる" : "浮かせない" },
          ]}
          choice={choice}
          onChoice={setChoice}
          only={only.total}
          install={install.total}
          installFee={toTaxIncluded(INSTALL_FEE_DEFAULT)}
          invalid={!only.valid}
          href={href}
          notes={["送料と取付金具は別途です。", ...STAINLESS_SIM_NOTES]}
        />
      }
    >
      <Step title="表面の仕上げを選ぶ" lead="同じ文字でも、仕上げで雰囲気が大きく変わります。">
        <PhotoOptions<StainlessFinish>
          name="stainless-finish"
          legend="表面の仕上げ"
          cols={2}
          options={STAINLESS_FINISH_ORDER.map((id) => {
            const unit = getStainlessUnit(id, mounting, thickness, size)
            return {
              value: id,
              label: STAINLESS_FINISHES.find((f) => f.id === id)?.name ?? id,
              text: FINISH_VIEW[id].text,
              extra: unit ? `1文字 ${yen(unit)}` : undefined,
              image: { src: `${IMG}/${FINISH_VIEW[id].image}.jpg`, alt: `${id}仕上げのステンレス切文字` },
            }
          })}
          value={finish}
          onChange={setFinish}
        />
        {finish === "塗装" ? (
          <label className="block">
            <span className="block text-[15px] font-bold text-primary md:text-base">塗りたい色（決まっていれば）</span>
            <input
              type="text"
              value={paintColor}
              onChange={(e) => setPaintColor(e.target.value)}
              placeholder="例：白、ロゴと同じ青、DIC 123"
              className="mt-1.5 h-14 w-full rounded-xl bg-card px-4 text-base text-primary ring-1 ring-[#b9c5d3] placeholder:text-[#5b6b7e] focus:outline-none focus:ring-[3px] focus:ring-primary"
            />
            <span className="mt-1.5 block text-[15px] leading-[1.7] text-foreground">色によって金額は変わりません。あとから決めても大丈夫です。</span>
          </label>
        ) : null}
        <Note>1文字あたりの金額は、いま選んでいる大きさと厚みで計算しています。</Note>
      </Step>

      <Step title="文字の高さと数を選ぶ" lead="会社の表札なら高さ8〜15cm、お店の入口の上なら20〜30cmが目安です。">
        <ChipOptions<StainlessSize>
          name="stainless-size"
          legend="文字の高さ"
          options={STAINLESS_SIZE_ORDER.map((s) => ({ value: s, label: SIZE_VIEW[s].label, disabled: !isSizeAllowed(mounting, s) }))}
          value={size}
          onChange={setSize}
        />
        <SubLabel>文字の数</SubLabel>
        <CountInput label="文字の数" value={charCount} unit="文字" onChange={setCharCount} />
        <SizeScale h={SIZE_VIEW[size].mm} letters={charCount} />
      </Step>

      <Step title="壁への付け方を選ぶ" lead="屋外ならボルト、店内やガラスなら両面テープが目安です。">
        <PhotoOptions<StainlessMounting>
          name="stainless-mounting"
          legend="壁への付け方"
          cols={2}
          options={[
            { value: "ボルト出し", label: "ボルトで固定する", text: "壁に穴をあけてしっかり固定。屋外や大きな文字に", image: { src: `${IMG}/mounting-bolt.jpg`, alt: "裏のボルトで壁に取り付けたステンレス切文字" } },
            { value: "両面テープ", label: "両面テープで貼る", text: "穴をあけない。高さ15cmまでの、店内やガラス面に", image: { src: `${IMG}/mounting-tape.jpg`, alt: "ガラス面に両面テープで貼ったステンレス切文字" } },
          ]}
          value={mounting}
          onChange={setMounting}
        />
        {tape ? null : <Note>ガルバリウム鋼板のような薄い壁には、ボルトで付けられないことがあります。壁の写真を送っていただければ確認します。</Note>}
      </Step>

      <Step title="板の厚みを選ぶ" lead={tape ? "両面テープで貼る場合は、軽い3mmだけになります。" : "厚いほど、横から見たときの重厚感が増します。"}>
        <ChipOptions<StainlessThickness>
          name="stainless-thickness"
          legend="板の厚み"
          cols={2}
          options={[
            { value: "3mm", label: "3mm", text: "定番の厚み" },
            { value: "5mm", label: "5mm", text: "重厚感を出したいときに", disabled: tape },
          ]}
          value={thickness}
          onChange={setThickness}
        />
      </Step>

      {tape ? null : (
        <Step title="壁から浮かせますか？" lead="文字の裏に短い筒（スペーサー）を入れて、壁とのあいだにすき間を作ります。">
          <PhotoOptions<"no" | "yes">
            name="stainless-spacer"
            legend="壁から浮かせるか"
            cols={2}
            options={[
              { value: "no", label: "ぴったり付ける", text: "すっきりした見た目。ほこりがたまりにくい", image: { src: `${HINT}/flat.webp`, alt: "壁にぴったり付けたステンレス切文字" } },
              { value: "yes", label: "浮かせて付ける", text: "影が出て、文字がくっきり見える", extra: `${extraFee(STAINLESS_SPACER_PRICE)}／1文字`, image: { src: `${HINT}/float.webp`, alt: "壁から浮かせて取り付け、影が出ているステンレス切文字" } },
            ]}
            value={spacer ? "yes" : "no"}
            onChange={(v) => setSpacer(v === "yes")}
          />
        </Step>
      )}
    </SimulatorShell>
  )
}

import type { ReactNode } from "react"
import type { EstimateFigure } from "@/data/sign-types/lp-types"

/**
 * 料金計算の選択肢に使う、小さな絵。身長170cmの人と看板を同じ縮尺で並べる（単位は mm）。
 * 同じ手順の選択肢は view を共通にして、大きさの違いがひと目でわかるようにする。
 */
const C = {
  person: "#7d92a9",
  ground: "#b9c8d8",
  wall: "#c9d6e3",
  metal: "#5d6f83",
  face: "#1f4a3d",
  line: "#f6efdc",
  text: "#ffffff",
  lit: "#fff3c9",
  litText: "#0f2742",
  glow: "#ffcf4a",
}

export type FigureView = { w: number; h: number; from: number }

/** 看板の下の高さ。形ごとの、よくある付け方 */
function liftOf(f: EstimateFigure): number {
  if (f.lift != null) return f.lift
  switch (f.form) {
    case "fabric":
      return 0
    case "round":
    case "square":
      return 2050
    case "banner":
      return f.w > f.h ? 2150 : 260
    case "aframe":
      return 190
    case "ledstand":
      return 230
    case "flag":
      return 480
    case "miniflag":
      return 960
    case "post":
      return 1450
    case "base":
      return 170
    case "field":
      return f.h > 1500 ? 650 : 850
    case "pole":
      return 1800
    case "tower":
      return 90
  }
}

const SIDE = 720

/** 同じ手順の絵を、同じ縮尺で描くための範囲 */
export function figureView(list: readonly EstimateFigure[]): FigureView {
  const hanging = list.every((f) => f.form === "round" || f.form === "square")
  const from = hanging ? 820 : 0
  const top = Math.max(1700, ...list.map((f) => liftOf(f) + f.h + (f.form === "flag" ? 140 : 0)))
  const wide = Math.max(...list.map((f) => f.w + (hanging ? 420 : f.form === "aframe" ? 260 : 120)))
  return { w: SIDE + 170 + wide, h: top + 170 - from, from }
}

function Person({ y0 }: { y0: number }) {
  return (
    <g transform={`translate(410 ${y0})`} fill={C.person}>
      <circle cx={0} cy={-1583} r={117} />
      <path d="M-128 -1430 H128 A92 92 0 0 1 220 -1338 V-840 A44 44 0 0 1 132 -840 V-1230 H118 V-52 A52 52 0 0 1 14 -52 V-760 H-14 V-52 A52 52 0 0 1 -118 -52 V-1230 H-132 V-840 A44 44 0 0 1 -220 -840 V-1338 A92 92 0 0 1 -128 -1430 Z" />
    </g>
  )
}

/** 看板の面。よこ長は1行、たて長は縦書き */
function Face({ x, y, w, h, lit, r = 14 }: { x: number; y: number; w: number; h: number; lit?: boolean; r?: number }) {
  const s = Math.min(w, h)
  const tall = h > w * 1.25
  const word = tall ? ["お", "店", "の", "名"] : ["お店の名前"]
  const size = tall ? Math.min(w * 0.58, (h * 0.84) / word.length) : Math.min(h * 0.42, w * 0.155)
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={lit ? C.lit : C.face} />
      <rect x={x + s * 0.07} y={y + s * 0.07} width={w - s * 0.14} height={h - s * 0.14} fill="none" stroke={lit ? C.litText : C.line} strokeWidth={Math.max(7, s * 0.016)} rx={r * 0.5} opacity={lit ? 0.5 : 0.9} />
      {word.map((t, i) => (
        <text key={t} x={x + w / 2} y={tall ? y + h / 2 + (i - (word.length - 1) / 2) * size * 1.12 : y + h / 2} dominantBaseline="central" textAnchor="middle" fontWeight={900} fontSize={size} fill={lit ? C.litText : C.text}>
          {t}
        </text>
      ))}
    </>
  )
}

function Glow({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return (
    <>
      <ellipse cx={cx} cy={cy} rx={rx * 1.42} ry={ry * 1.42} fill={C.glow} opacity={0.22} />
      <ellipse cx={cx} cy={cy} rx={rx * 1.22} ry={ry * 1.22} fill={C.glow} opacity={0.32} />
    </>
  )
}

/** のぼりの生地の違い。表から見たところと、裏から見たところを並べる */
function FabricPair({ both, label }: { both?: boolean; label: string }) {
  const flag = (x: number, back: boolean) => {
    const see = back && !both // 片面印刷を裏から見ると、文字が反対向きに薄く透ける
    const cx = x + 215
    return (
      <g key={x}>
        <rect x={back ? x + 440 : x - 34} y={40} width={24} height={1000} fill="#8fa0b2" />
        <g transform={see ? `translate(${cx * 2} 0) scale(-1 1)` : undefined}>
          <rect x={x} y={70} width={430} height={860} rx={6} fill={see ? "#8fb0a5" : C.face} />
          {["営", "業", "中"].map((t, i) => (
            <text key={t} x={cx} y={235 + i * 265} dominantBaseline="central" textAnchor="middle" fontWeight={900} fontSize={245} fill={C.text} opacity={see ? 0.72 : 1}>
              {t}
            </text>
          ))}
        </g>
        <text x={cx} y={1130} dominantBaseline="central" textAnchor="middle" fontWeight={900} fontSize={132} fill={C.litText}>
          {back ? "裏" : "表"}
        </text>
      </g>
    )
  }
  return (
    <svg viewBox="0 0 1560 1240" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" role="img" aria-label={label}>
      {flag(240, false)}
      {flag(890, true)}
    </svg>
  )
}

export function SignFigure({ figure: f, view, label }: { figure: EstimateFigure; view: FigureView; label: string }) {
  if (f.form === "fabric") return <FabricPair both={f.both} label={label} />
  // SVG は下向きが正なので、地面からの高さ v を画面の y に直す
  const y0 = view.h + view.from
  const Y = (v: number) => y0 - v
  const lift = liftOf(f)
  const { w, h, lit } = f
  const area = view.w - SIDE - 60
  const x = SIDE + (area - w) / 2
  const cx = x + w / 2
  const top = Y(lift + h)
  let art: ReactNode = null

  if (f.form === "round" || f.form === "square") {
    const wallX = view.w - 210
    const sx = wallX - 210 - w
    const cy = Y(lift + h / 2)
    art = (
      <>
        <rect x={wallX} y={0} width={210} height={view.h} fill={C.wall} />
        {lit ? <Glow cx={sx + w / 2} cy={cy} rx={w / 2} ry={h / 2} /> : null}
        <rect x={sx + w - 30} y={cy - 38} width={wallX - sx - w + 30} height={76} fill={C.metal} />
        <rect x={wallX - 34} y={cy - 120} width={34} height={240} fill={C.metal} />
        {f.form === "round" ? (
          <>
            <circle cx={sx + w / 2} cy={cy} r={w / 2} fill={lit ? C.lit : C.face} stroke="#8fa0b2" strokeWidth={w * 0.05} />
            <text x={sx + w / 2} y={cy} dominantBaseline="central" textAnchor="middle" fontWeight={900} fontSize={w * 0.34} fill={lit ? C.litText : C.text}>
              店名
            </text>
          </>
        ) : (
          <>
            <rect x={sx} y={cy - h / 2} width={w} height={h} rx={w * 0.09} fill={lit ? C.lit : C.face} stroke="#8fa0b2" strokeWidth={w * 0.05} />
            <text x={sx + w / 2} y={cy} dominantBaseline="central" textAnchor="middle" fontWeight={900} fontSize={w * 0.36} fill={lit ? C.litText : C.text}>
              店名
            </text>
          </>
        )}
      </>
    )
  } else if (f.form === "banner") {
    const d = 46
    art = (
      <>
        <Face x={x} y={top} w={w} h={h} r={4} />
        {[
          [x + d, top + d],
          [x + w - d, top + d],
          [x + d, top + h - d],
          [x + w - d, top + h - d],
        ].map(([a, b]) => (
          <circle key={`${a}-${b}`} cx={a} cy={b} r={24} fill="#f1d38a" stroke="#8a6a1f" strokeWidth={9} />
        ))}
      </>
    )
  } else if (f.form === "aframe") {
    art = (
      <>
        <path d={`M${cx + w * 0.16} ${top - 40} L${x + w + 215} ${Y(0)}`} stroke={C.metal} strokeWidth={42} opacity={0.75} />
        {f.both ? <path d={`M${x + w * 0.9} ${top} L${x + w + 40} ${top + 20} L${x + w + 170} ${Y(lift + 20)} L${x + w} ${Y(lift)} Z`} fill="#2f6b59" /> : null}
        <rect x={x - 34} y={top - 40} width={w + 68} height={h + 74} rx={18} fill={C.metal} />
        <rect x={x - 34} y={Y(lift + 40)} width={46} height={lift + 40} fill={C.metal} />
        <rect x={x + w - 12} y={Y(lift + 40)} width={46} height={lift + 40} fill={C.metal} />
        <Face x={x} y={top} w={w} h={h} r={4} />
      </>
    )
  } else if (f.form === "ledstand") {
    art = (
      <>
        <Glow cx={cx} cy={top + h / 2} rx={w / 2} ry={h / 2} />
        <rect x={x - 44} y={top - 50} width={w + 88} height={h + 100} rx={46} fill={C.metal} />
        <rect x={cx - w * 0.3} y={Y(lift)} width={w * 0.6} height={lift - 60} fill={C.metal} />
        <rect x={x - 70} y={Y(90)} width={w + 140} height={90} rx={30} fill={C.metal} />
        <Face x={x} y={top} w={w} h={h} lit r={8} />
      </>
    )
  } else if (f.form === "flag") {
    art = (
      <>
        <rect x={x - 46} y={top - 120} width={34} height={lift + h + 120} fill="#8fa0b2" />
        <rect x={x - 46} y={top - 40} width={w + 60} height={24} fill="#8fa0b2" />
        <path d={`M${x} ${top} H${x + w} V${top + h * 0.97} Q${x + w * 0.7} ${top + h * 1.02} ${x + w * 0.45} ${top + h * 0.985} T${x} ${top + h} Z`} fill={C.face} />
        <Face x={x} y={top} w={w} h={h * 0.96} r={2} />
        <rect x={x - 240} y={Y(190)} width={430} height={190} rx={46} fill={C.metal} />
      </>
    )
  } else if (f.form === "miniflag") {
    art = (
      <>
        <rect x={SIDE + 70} y={Y(900)} width={area - 120} height={70} rx={14} fill="#a9785a" />
        <rect x={SIDE + 130} y={Y(830)} width={70} height={830} fill="#8a5f45" />
        <rect x={SIDE + area - 180} y={Y(830)} width={70} height={830} fill="#8a5f45" />
        <rect x={cx - w / 2 - 22} y={top - 24} width={14} height={h + 84} fill={C.metal} />
        <rect x={cx - w / 2 - 70} y={Y(930)} width={130} height={30} rx={10} fill={C.metal} />
        <Face x={x} y={top} w={w} h={h} r={2} />
      </>
    )
  } else if (f.form === "post" || f.form === "pole") {
    const p = f.form === "post" ? 56 : 170
    art = (
      <>
        <rect x={cx - p / 2} y={top + h * 0.5} width={p} height={lift + h * 0.5} fill={C.metal} />
        {f.form === "pole" ? <rect x={x - 28} y={top - 28} width={w + 56} height={h + 56} rx={16} fill={C.metal} /> : null}
        <Face x={x} y={top} w={w} h={h} r={f.form === "post" ? 24 : 8} />
      </>
    )
  } else if (f.form === "field") {
    const legs = w > 2400 ? [0.14, 0.5, 0.86] : [0.2, 0.8]
    art = (
      <>
        {legs.map((a) => (
          <rect key={a} x={x + w * a - 45} y={top + 40} width={90} height={lift + h - 40} fill={C.metal} />
        ))}
        <Face x={x} y={top} w={w} h={h} r={6} />
      </>
    )
  } else if (f.form === "tower") {
    art = (
      <>
        <rect x={x - 60} y={Y(90)} width={w + 120} height={90} fill="#8fa0b2" />
        <rect x={x - 22} y={top - 40} width={w + 44} height={h + 40} rx={10} fill={C.metal} />
        <Face x={x} y={top} w={w} h={h} r={4} />
      </>
    )
  } else if (f.form === "base") {
    art = (
      <>
        <rect x={x - 80} y={Y(130)} width={w + 160} height={130} rx={20} fill="#8fa0b2" />
        <rect x={x - 26} y={top - 26} width={w + 52} height={lift + h - 80} rx={12} fill={C.metal} />
        <Face x={x} y={top} w={w} h={h} r={4} />
      </>
    )
  }

  return (
    <svg viewBox={`0 0 ${view.w} ${view.h}`} preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" role="img" aria-label={label}>
      {art}
      <Person y0={y0} />
      {view.from === 0 ? <rect x={-view.w * 2} y={y0 - 1} width={view.w * 5} height={46} fill={C.ground} /> : null}
    </svg>
  )
}

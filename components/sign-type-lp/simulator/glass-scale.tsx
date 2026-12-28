/** 貼る広さ（m²）を、身長170cmの人とガラスで見せる図。ウィンドウサインの料金計算で使う */
const TEXT: [number, string][] = [
  [1, "小窓や、ガラス戸の上半分くらいの広さです。"],
  [2, "ガラス戸1枚くらいの広さです。"],
  [4, "大きなガラス1枚くらいの広さです。"],
  [7, "入口まわりのガラスを広く使う大きさです。"],
  [12, "お店の正面のガラスをほぼ使う大きさです。"],
  [99, "大きなお店の、正面いっぱいの広さです。"],
]

export function GlassScale({ area }: { area: number }) {
  const h = area <= 1 ? 1000 : 2000
  const w = Math.round((area * 1_000_000) / h)
  const viewW = Math.max(2700, 760 + w + 240)
  const viewH = 2360
  const x = 760 + (viewW - 760 - w) / 2 - 60
  const y = viewH - h - (area <= 1 ? 900 : 90)
  const panes = Math.max(1, Math.round(w / 1000))
  const meters = Number((w / 1000).toFixed(1))
  return (
    <figure className="overflow-hidden rounded-2xl bg-secondary">
      <svg viewBox={`0 0 ${viewW} ${viewH}`} preserveAspectRatio="xMidYMax meet" className="block max-h-[17rem] w-full" role="img" aria-label={`身長170cmの人と比べた、よこ${meters}m・たて${h / 1000}mのガラスの広さ`}>
        <g transform={`translate(350 ${viewH})`} fill="#7d92a9">
          <circle cx={0} cy={-1583} r={117} />
          <path d="M-128 -1430 H128 A92 92 0 0 1 220 -1338 V-840 A44 44 0 0 1 132 -840 V-1230 H118 V-52 A52 52 0 0 1 14 -52 V-760 H-14 V-52 A52 52 0 0 1 -118 -52 V-1230 H-132 V-840 A44 44 0 0 1 -220 -840 V-1338 A92 92 0 0 1 -128 -1430 Z" />
        </g>
        <rect x={x - 40} y={y - 40} width={w + 80} height={h + 80} rx={14} fill="#5d6f83" />
        <rect x={x} y={y} width={w} height={h} fill="#cfe4f4" />
        {/* 貼ったシート */}
        <rect x={x} y={y + h * 0.3} width={w} height={h * 0.42} fill="#ffffff" opacity={0.85} />
        <text x={x + w / 2} y={y + h * 0.51} dominantBaseline="central" textAnchor="middle" fontWeight={900} fontSize={Math.min(h * 0.15, w * 0.17)} fill="#1f4a3d">
          お店の名前
        </text>
        {Array.from({ length: panes - 1 }, (_, i) => (
          <rect key={i} x={x + (w / panes) * (i + 1) - 14} y={y} width={28} height={h} fill="#5d6f83" />
        ))}
      </svg>
      <div aria-hidden="true" className="h-2.5 bg-[#b9c8d8]" />
      <figcaption className="bg-card/70 px-4 py-3 text-[15px] leading-[1.7] text-foreground md:px-5 md:text-base">
        <span className="block font-black text-primary">
          {area}m² ＝ よこ {meters}m × たて {h / 1000}m くらい
        </span>
        {TEXT.find(([max]) => area <= max)?.[1]}
      </figcaption>
    </figure>
  )
}

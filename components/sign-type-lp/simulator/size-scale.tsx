import { cn } from "@/lib/utils"

/**
 * 看板の大きさを、身長170cmの人と並べて見せる図（単位は mm）。数字だけでは大きさが想像しにくいので、必ず添える。
 * 文字の看板は letters に文字数を渡すと、その数の文字を実際の大きさで並べる。
 */
const WORDS = ["", "看", "食堂", "整骨院", "らーめん", "パンのお店", "喫茶ひだまり", "ひだまり整骨院", "駅前ひだまり歯科"]
const LONG = "株式会社駅前ひだまり不動産センター"

const cm = (mm: number) => {
  const v = mm / 10
  return v >= 100 ? `${Number((v / 100).toFixed(2))}m` : `${Number(v.toFixed(1))}cm`
}

function plateHint(w: number, h: number): string {
  const long = Math.max(w, h)
  if (long <= 350) return "表札や、部屋の入口の札くらいの大きさです。"
  if (long <= 700) return "入口の横に付ける案内板くらいの大きさです。"
  if (long <= 1300) return "壁の案内や、駐車場の看板でよく使う大きさです。"
  if (long <= 2500) return "入口の上に付ける看板くらいの大きさです。"
  return "お店の正面をいっぱいに使う、大きな看板です。"
}

export function SizeScale({ w, h, letters, className }: { w?: number; h: number; letters?: number; className?: string }) {
  const count = letters ?? 0
  const word = count > 0 ? (WORDS[count] ?? LONG.slice(0, count)) : ""
  if (count > LONG.length || h <= 0 || (count === 0 && !w)) return null

  const signW = count > 0 ? Math.round(h * 1.04 * count) : (w as number)
  // 人の横幅ぶん（720）＋看板＋余白。小さい看板でも人が大きくなりすぎないよう、最低の幅を決める
  const viewW = Math.max(2500, 820 + signW + 260)
  const high = signW > 1500 || h > 1100
  const bottom = high ? Math.max(2050, 0) : 1450 - h / 2
  const viewH = Math.max(1940, bottom + h + 230)
  const x = high && signW > viewW - 1080 ? viewW - signW - 130 : 820 + (viewW - 820 - signW) / 2
  const y = viewH - bottom - h
  const line = Math.max(9, viewW / 260)
  const read = count > 0 ? [Math.round((h / 10) * 4), Math.round((h / 10) * 5)] : null

  return (
    <figure className={cn("overflow-hidden rounded-2xl bg-secondary", className)}>
      <svg viewBox={`0 0 ${viewW} ${viewH}`} preserveAspectRatio="xMidYMax meet" className="block max-h-[18rem] w-full" role="img" aria-label={`身長170cmの人と比べた、よこ${cm(signW)}・たて${cm(h)}の看板の大きさ`}>
        {/* 人（170cm） */}
        <g transform={`translate(410 ${viewH})`} fill="#7d92a9">
          <circle cx={0} cy={-1583} r={117} />
          <path d="M-128 -1430 H128 A92 92 0 0 1 220 -1338 V-840 A44 44 0 0 1 132 -840 V-1230 H118 V-52 A52 52 0 0 1 14 -52 V-760 H-14 V-52 A52 52 0 0 1 -118 -52 V-1230 H-132 V-840 A44 44 0 0 1 -220 -840 V-1338 A92 92 0 0 1 -128 -1430 Z" />
        </g>
        {count > 0 ? (
          <text x={x} y={y + h * 0.88} fontSize={h} fontWeight={900} fill="#0f2742" textLength={signW} lengthAdjust="spacingAndGlyphs">
            {word}
          </text>
        ) : (
          <>
            <rect x={x} y={y} width={signW} height={h} rx={Math.min(18, h * 0.04)} fill="#1f4a3d" />
            <rect x={x + Math.min(signW, h) * 0.07} y={y + Math.min(signW, h) * 0.07} width={signW - Math.min(signW, h) * 0.14} height={h - Math.min(signW, h) * 0.14} fill="none" stroke="#f6efdc" strokeWidth={Math.max(4, Math.min(signW, h) * 0.014)} />
            <text x={x + signW / 2} y={y + h / 2} dominantBaseline="central" textAnchor="middle" fontWeight={900} fontSize={Math.min(h * 0.42, signW * 0.15)} fill="#ffffff">
              お店の名前
            </text>
          </>
        )}
        {/* 寸法 */}
        <g stroke="#b45309" strokeWidth={line} fill="none">
          <path d={`M${x} ${y - 70} H${x + signW} M${x} ${y - 105} V${y - 35} M${x + signW} ${y - 105} V${y - 35}`} />
        </g>
      </svg>
      <div aria-hidden="true" className="h-2.5 bg-[#b9c8d8]" />
      <figcaption className="bg-card/70 px-4 py-3 text-[15px] leading-[1.7] text-foreground md:px-5 md:text-base">
        <span className="block font-black text-primary">
          よこ {cm(signW)} × たて {cm(h)}
          {count > 0 ? "（およそ）" : ""}
        </span>
        {read ? `遠くから読める目安は ${read[0]}〜${read[1]}m です。` : plateHint(w as number, h)}
      </figcaption>
    </figure>
  )
}

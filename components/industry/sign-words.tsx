import { Jp } from "@/components/site/jp"

type Group = { title: string; lines: readonly string[] }

/** 看板の見た目（種類ごとに2〜4色）。1行ずつ順番に使う */
const LOOKS = {
  // 店名の看板：板に文字
  plate: ["bg-[#12233f] text-white", "bg-white text-[#12233f] ring-1 ring-inset ring-[#12233f]/20", "bg-[#6f3a1f] text-[#fff3dc]", "bg-[#1f4d3a] text-[#f8f3e2]"],
  // 窓：暗めのガラスに白文字
  glass: ["bg-gradient-to-br from-[#27405c] via-[#466583] to-[#2f4a68] text-white", "bg-gradient-to-br from-[#2f4a68] via-[#3f5d7b] to-[#27405c] text-white"],
  // のぼり・幕・スタンド：目立つ色
  promo: ["bg-[#b3261e] text-white", "bg-[#ffd23f] text-[#3b1f00]", "bg-[#22352d] text-white ring-4 ring-inset ring-[#9a6a3c]", "bg-[#fff6e3] text-[#8a1f14] ring-1 ring-inset ring-[#8a1f14]/25"],
  // 案内：道案内の色
  guide: ["bg-[#0b57a4] text-white", "bg-white text-[#12233f] ring-1 ring-inset ring-[#12233f]/20", "bg-[#ffcc00] text-[#1d1d1d]"],
} as const

function lookOf(title: string): keyof typeof LOOKS {
  if (/案内|誘導|安全/.test(title)) return "guide"
  if (/のぼり|幕|スタンド|黒板|電飾/.test(title)) return "promo"
  if (/ウィンドウ|ドア/.test(title)) return "glass"
  return "plate"
}

/** 「ラーメン ○○（業態名を店名と同じ大きさで）」のような、作り方のメモを看板の外に出す */
function split(line: string): { text: string; note?: string } {
  const m = line.match(/^(.*?)（([^（）]*(?:大きさ|つき|添えて|横断幕|小さく)[^（）]*)）$/)
  return m ? { text: m[1].trim(), note: m[2] } : { text: line }
}

/** 看板に載せる言葉の例を、小さな看板の形で並べる */
export function SignWords({ groups, className = "" }: { groups: readonly Group[]; className?: string }) {
  return (
    <div className={`grid gap-x-8 gap-y-10 lg:grid-cols-3 ${className}`.trim()}>
      {groups.map((g) => {
        const look = lookOf(g.title)
        const tones = LOOKS[look]
        return (
          <div key={g.title}>
            <h3 className="text-xl font-black leading-snug text-primary">
              <Jp>{g.title}</Jp>
            </h3>
            <ul className="mt-4 space-y-3">
              {g.lines.map((line, i) => {
                const { text, note } = split(line)
                return (
                  <li key={line}>
                    <p className={`relative flex min-h-[4.75rem] items-center justify-center rounded-md px-7 py-3.5 text-center text-lg font-black leading-[1.5] shadow-md shadow-primary/15 ${tones[i % tones.length]}`}>
                      {look === "plate" &&
                        ["left-2 top-2", "right-2 top-2", "bottom-2 left-2", "bottom-2 right-2"].map((pos) => (
                          <span key={pos} aria-hidden="true" className={`absolute h-1.5 w-1.5 rounded-full bg-current opacity-45 ${pos}`} />
                        ))}
                      <Jp>{text}</Jp>
                    </p>
                    {note && <p className="mt-1.5 text-[15px] leading-[1.6] text-foreground">{note}</p>}
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

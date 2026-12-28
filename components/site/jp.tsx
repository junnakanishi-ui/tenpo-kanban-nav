import { Children, Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react"
import { balanceLines, segment, textUnits } from "@/lib/budoux"

function wrapText(text: string): ReactNode {
  const parts = segment(text)
  if (parts.length <= 1) return text
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ))
}

/**
 * 文字列（と、その中の <span> などの装飾タグ）に文節ごとの改行位置を入れる。
 * 親要素に className="jp" を付けると、その位置でしか改行されなくなる。
 */
export function jp(node: ReactNode): ReactNode {
  if (typeof node === "string") return wrapText(node)
  if (typeof node === "number") return node
  if (Array.isArray(node)) {
    // 隣り合う文字列・数値は1つにまとめてから区切る（{name}の看板 のような連結を自然に切るため）
    const merged: ReactNode[] = []
    for (const item of node.flat(Infinity) as ReactNode[]) {
      const last = merged[merged.length - 1]
      const isText = typeof item === "string" || typeof item === "number"
      if (isText && (typeof last === "string" || typeof last === "number")) merged[merged.length - 1] = `${last}${item}`
      else merged.push(item)
    }
    return merged.map((item, i) => <Fragment key={i}>{jp(item)}</Fragment>)
  }
  if (isValidElement(node) && node.type === Fragment) {
    const el = node as ReactElement<{ children?: ReactNode }>
    return jp(Children.toArray(el.props.children))
  }
  if (isValidElement(node) && typeof node.type === "string" && node.type !== "br" && node.type !== "wbr") {
    const el = node as ReactElement<{ children?: ReactNode }>
    if (el.props.children === undefined) return el
    return cloneElement(el, undefined, jp(Children.toArray(el.props.children)))
  }
  return node
}

/**
 * 文節の途中で改行されないテキスト。見出し・短いリード文・ボタン横の一言に使う。
 * 例：<h2><Jp>看板の点検が必要な3つの理由</Jp></h2>
 */
export function Jp({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`jp ${className}`.trim()}>{jp(Children.toArray(children))}</span>
}

/**
 * 2つの文でできた見出し。文の終わり（？ 。 ！）で必ず改行し、その中は文節で折り返す。
 * 例：「どの看板の値段を直せばいい？写真を送るだけで無料でお答えします」
 */
export function JpLines({ children }: { children: string }) {
  const lines = (children.match(/[^？。！]+[？。！]*」?/g) ?? [children]).map((l) => l.trim()).filter(Boolean)
  if (lines.length < 2) return <Jp>{children}</Jp>
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="block">
          <Jp>{line}</Jp>
        </span>
      ))}
    </>
  )
}

type FitTitleProps = {
  /** 行は \n で区切る。1行は全角13文字前後までにすると大きく表示できる */
  text: string
  /** 大見出しの上に小さく出す主題（例：ウィンドウサイン）。見出しタグの中に入る */
  kicker?: string
  /** 中央寄せ */
  center?: boolean
  id?: string
  as?: "h1" | "h2" | "p"
  className?: string
  /** 文字サイズの上限（rem）。既定 3.25rem（52px） */
  max?: number
  /** 文字サイズの下限（rem）。既定 1.625rem（26px） */
  min?: number
  /** \n がない長い文を自動で行分けするときの1行の上限（全角文字数） */
  autoUnits?: number
}

/**
 * ヒーローの大見出し。行ごとに区切り、いちばん長い行が枠にちょうど収まる文字サイズにする。
 * 画面幅が変わっても、行の途中で折り返されない（極端に狭い場合だけ文節で折り返す）。
 */
export function FitTitle({ text, kicker, center, id, as: Tag = "h1", className = "", max = 3.25, min: minProp, autoUnits = 13 }: FitTitleProps) {
  const min = minProp ?? 1.25
  const lines = text.includes("\n") ? text.split("\n").filter(Boolean) : balanceLines(text, autoUnits)
  // 字間（0.03em）と余白ぶんを足して、少し余裕を持たせる
  const units = Math.max(...lines.map((l) => textUnits(l) * 1.03 + 0.35), 6)
  return (
    <div className="fit">
      <Tag
        id={id}
        className={`fit-title jp font-black text-primary ${className}`.trim()}
        style={{ "--fit-u": units.toFixed(2), "--fit-max": `${max}rem`, "--fit-min": `${min}rem` } as React.CSSProperties}
      >
        {kicker && (
          <span className={`mb-2 flex items-center gap-3 text-lg leading-normal tracking-[0.06em] md:mb-2.5 md:text-[22px] ${center ? "justify-center" : ""}`}>
            <span aria-hidden="true" className="h-[3px] w-8 shrink-0 rounded-full bg-accent" />
            {kicker}
            <span className="sr-only">：</span>
          </span>
        )}
        {lines.map((line, i) => (
          <span key={i} className="block">
            {jp(line)}
          </span>
        ))}
      </Tag>
    </div>
  )
}

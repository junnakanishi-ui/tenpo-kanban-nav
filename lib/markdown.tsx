import { Fragment, type ReactNode } from "react"
import Image from "next/image"
import Link from "@/components/site/link"
import { EcLink } from "@/components/guide/ec-link"
import { jp } from "@/components/site/jp"

/**
 * 記事本文用の小さな Markdown レンダラー。
 * 依存を増やさず、記事で使う構文だけを扱う（見出し・段落・箇条書き・表・引用・画像・太字・リンク）。
 */

export type Heading = { id: string; text: string; level: 2 | 3 }

/** 本文に差し込める図（components/guide/article-figure.tsx） */
export type FigureName = "map" | "look" | "anatomy" | "dresser" | "colors" | "fonts" | "spots" | "pair"

type Block =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "p"; lines: string[] }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] }
  | { type: "quote"; lines: string[] }
  | { type: "img"; alt: string; src: string; caption?: string }
  | { type: "cta" }
  | { type: "ec" }
  | { type: "figure"; name: FigureName; slugs: string[]; night: boolean }
  | { type: "hr" }

const FIGURE_RE = /^\[\[(map|look|anatomy|dresser|colors|fonts|spots|pair)(?::([\w-]+(?:,[\w-]+)*))?(:night)?\]\]$/
const IMG_RE = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/

export function parseMarkdown(body: string): Block[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n")
  const blocks: Block[] = []
  let h2 = 0
  let h3 = 0
  let para: string[] = []
  let list: { type: "ul" | "ol"; items: string[] } | null = null
  let table: { header: string[]; rows: string[][] } | null = null
  let quote: string[] = []

  const flushPara = () => {
    if (para.length) blocks.push({ type: "p", lines: para })
    para = []
  }
  const flushList = () => {
    if (list) blocks.push({ type: list.type, items: list.items })
    list = null
  }
  const flushTable = () => {
    if (table) blocks.push({ type: "table", header: table.header, rows: table.rows })
    table = null
  }
  const flushQuote = () => {
    if (quote.length) blocks.push({ type: "quote", lines: quote })
    quote = []
  }
  const flushAll = () => {
    flushPara()
    flushList()
    flushTable()
    flushQuote()
  }
  const splitRow = (line: string) =>
    line
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim())

  for (const raw of lines) {
    const line = raw.trimEnd()
    if (line.trim() === "") {
      flushAll()
      continue
    }
    if (line.startsWith("## ")) {
      flushAll()
      h2 += 1
      h3 = 0
      blocks.push({ type: "h2", id: `sec-${h2}`, text: line.slice(3).trim() })
      continue
    }
    if (line.startsWith("### ")) {
      flushAll()
      h3 += 1
      blocks.push({ type: "h3", id: `sec-${h2}-${h3}`, text: line.slice(4).trim() })
      continue
    }
    if (line.trim() === "[[cta]]") {
      flushAll()
      blocks.push({ type: "cta" })
      continue
    }
    if (line.trim() === "[[ec]]") {
      flushAll()
      blocks.push({ type: "ec" })
      continue
    }
    const figure = line.trim().match(FIGURE_RE)
    if (figure) {
      flushAll()
      blocks.push({ type: "figure", name: figure[1] as FigureName, slugs: figure[2]?.split(",") ?? [], night: Boolean(figure[3]) })
      continue
    }
    if (/^---+$/.test(line.trim())) {
      flushAll()
      blocks.push({ type: "hr" })
      continue
    }
    const img = line.match(IMG_RE)
    if (img) {
      flushAll()
      blocks.push({ type: "img", alt: img[1], src: img[2], caption: img[3] })
      continue
    }
    if (/^\s*[-*]\s+/.test(line)) {
      flushPara()
      flushTable()
      flushQuote()
      if (!list || list.type !== "ul") {
        flushList()
        list = { type: "ul", items: [] }
      }
      list.items.push(line.replace(/^\s*[-*]\s+/, ""))
      continue
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      flushPara()
      flushTable()
      flushQuote()
      if (!list || list.type !== "ol") {
        flushList()
        list = { type: "ol", items: [] }
      }
      list.items.push(line.replace(/^\s*\d+[.)]\s+/, ""))
      continue
    }
    if (line.trim().startsWith("|")) {
      flushPara()
      flushList()
      flushQuote()
      if (/^\|?\s*:?-{2,}/.test(line.trim())) continue // 区切り行
      const cells = splitRow(line)
      if (!table) table = { header: cells, rows: [] }
      else table.rows.push(cells)
      continue
    }
    if (line.startsWith("> ") || line === ">") {
      flushPara()
      flushList()
      flushTable()
      quote.push(line.replace(/^>\s?/, ""))
      continue
    }
    // 通常の段落行
    flushList()
    flushTable()
    flushQuote()
    para.push(line)
  }
  flushAll()
  return blocks
}

export function extractHeadings(body: string): Heading[] {
  const out: Heading[] = []
  for (const b of parseMarkdown(body)) {
    if (b.type === "h2") out.push({ id: b.id, text: b.text, level: 2 })
    else if (b.type === "h3") out.push({ id: b.id, text: b.text, level: 3 })
  }
  return out
}

const INLINE_RE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g
const LINK_RE = /^\[([^\]]+)\]\(([^)]+)\)$/

export function renderInline(text: string, location = "article"): ReactNode[] {
  const parts = text.split(INLINE_RE).filter((p) => p !== "")
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-primary">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <span key={i} className="rounded bg-muted px-1.5 py-0.5 text-[0.95em] font-bold text-primary">
          {part.slice(1, -1)}
        </span>
      )
    }
    const link = part.match(LINK_RE)
    if (link) {
      const [, label, href] = link
      const cls = "font-bold text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
      // リンクの前と、リンクの言葉の文節でも折り返せるようにする（表のせまいマスで、ひとかたまりになってはみ出すのを防ぐ）
      const gap = i > 0 && !/[（「『【]$/.test(parts[i - 1]) ? <wbr /> : null
      const anchor =
        href.startsWith("/") || href.startsWith("#") ? (
          <Link href={href} className={cls}>
            {jp(label)}
          </Link>
        ) : href.includes("trade-sign.com") ? (
          <EcLink href={href} location={`inline:${location}`} className={cls}>
            {jp(label)}
          </EcLink>
        ) : (
          <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
            {jp(label)}
          </a>
        )
      return (
        <Fragment key={i}>
          {gap}
          {anchor}
        </Fragment>
      )
    }
    return <span key={i}>{part}</span>
  })
}

/**
 * 記事の表。3列以上の表は、スマホでは1行ずつのまとまりにして縦に並べる（横にずらさなくても全部読める）。
 */
/** 文字の幅を「漢字何文字ぶんか」で数える（数字や記号は約0.58文字ぶん） */
function widthInKanji(cell: string): number {
  const text = cell.replace(/\*\*/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
  return [...text].reduce((n, c) => n + (/[\x20-\x7e]/.test(c) ? 0.58 : 1), 0)
}

function ArticleTable({ header, rows, location }: { header: string[]; rows: string[][]; location: string }) {
  const stack = header.length > 2
  // 見出しが短い表は「見出し：中身」を横に、長い表は見出しの下に中身を置く
  const side = header.slice(1).every((h) => h.replace(/\*\*/g, "").length <= 8)
  // 1列目が「黄」「5cm」のように短いと何のことかわからないので、スマホでは見出しも一緒に出す
  const named = stack && rows.every((r) => (r[0] ?? "").replace(/\*\*/g, "").length <= 6)
  // PCでは、短い項目名・金額・期間を途中で折り返さない（「7〜／10営業日」「13,200円／〜」を防ぐ）。
  // 列が多い表ほど短いものだけにして、表の幅からはみ出さないようにする。
  // <wbr> は nowrap でも改行してしまうので、この場合は jp() を通さない
  const maxLen = header.length <= 3 ? [12, 9] : header.length === 4 ? [9, 6.5] : [6.5, 5.6]
  const oneLine = (c: string, j: number) => stack && widthInKanji(c) <= maxLen[j === 0 ? 0 : 1]
  return (
    <div className="@container mt-6 overflow-hidden rounded-2xl ring-1 ring-border md:overflow-x-auto">
      <table role="table" className={`article-table w-full border-collapse text-base ${stack ? "@max-[700px]:block" : ""}`}>
        <thead className={stack ? "@max-[700px]:sr-only" : ""}>
          <tr role="row" className="bg-primary text-left text-primary-foreground">
            {header.map((h, j) => (
              <th key={j} role="columnheader" className="jp px-4 py-3 font-bold">
                {jp(renderInline(h, location))}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={stack ? "@max-[700px]:block" : ""}>
          {rows.map((row, r) => (
            <tr key={r} role="row" className={`${r % 2 === 0 ? "bg-card" : "bg-secondary/60"} ${stack ? "@max-[700px]:block @max-[700px]:px-4 @max-[700px]:py-4" : ""}`}>
              {row.map((c, j) => (
                <td
                  key={j}
                  role="cell"
                  data-label={header[j]?.replace(/\*\*/g, "")}
                  className={`align-top leading-[1.75] ${j === 0 ? "font-bold text-primary" : "text-foreground"} ${
                    !stack
                      ? `px-4 py-3 ${j === 0 ? "w-[34%] md:w-[30%]" : ""}`
                      : j === 0
                        ? `@max-[700px]:block @max-[700px]:pb-1 @max-[700px]:text-[17px] @max-[700px]:font-black @min-[700px]:px-4 @min-[700px]:py-3 ${named ? "@max-[700px]:before:mr-3 @max-[700px]:before:text-[15px] @max-[700px]:before:font-bold @max-[700px]:before:text-foreground @max-[700px]:before:content-[attr(data-label)]" : ""}`
                        : `${side ? "@max-[700px]:grid @max-[700px]:grid-cols-[7.75rem_minmax(0,1fr)] @max-[700px]:gap-2 @max-[700px]:pt-1" : "@max-[700px]:block @max-[700px]:pt-2 @max-[700px]:before:block"} @max-[700px]:before:text-[15px] @max-[700px]:before:font-bold @max-[700px]:before:leading-[1.87] @max-[700px]:before:text-accent @max-[700px]:before:content-[attr(data-label)] @min-[700px]:px-4 @min-[700px]:py-3`
                  }`}
                >
                  {oneLine(c, j) ? <span className="@min-[700px]:whitespace-nowrap">{renderInline(c, location)}</span> : <span className="jp">{jp(renderInline(c, location))}</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

type RenderOptions = {
  location?: string
  renderCta?: () => ReactNode
  renderEc?: () => ReactNode
  renderFigure?: (f: { name: FigureName; slugs: string[]; night: boolean }) => ReactNode
}

export function renderMarkdown(body: string, opts: RenderOptions = {}): ReactNode[] {
  const location = opts.location ?? "article"
  return parseMarkdown(body).map((b, i) => {
    switch (b.type) {
      case "h2":
        return (
          <h2
            key={i}
            id={b.id}
            className="jp mt-16 scroll-mt-28 border-l-4 border-accent pl-4 text-[1.4375rem] font-black leading-[1.5] text-primary first:mt-0 md:text-[1.875rem]"
          >
            {jp(renderInline(b.text, location))}
          </h2>
        )
      case "h3":
        return (
          <h3 key={i} id={b.id} className="jp mt-11 scroll-mt-28 text-[1.1875rem] font-black leading-[1.55] text-primary md:text-[1.4375rem]">
            {jp(renderInline(b.text, location))}
          </h3>
        )
      case "p":
        return (
          <p key={i} className="mt-6 text-pretty text-base leading-[2] text-foreground">
            {b.lines.map((l, j) => (
              <span key={j}>
                {renderInline(l, location)}
                {j < b.lines.length - 1 && <br />}
              </span>
            ))}
          </p>
        )
      case "ul":
        return (
          <ul key={i} className="mt-5 space-y-2 pl-1">
            {b.items.map((it, j) => (
              <li key={j} className="flex gap-3 text-base leading-[1.9] text-foreground">
                <span className="mt-[0.75em] h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{renderInline(it, location)}</span>
              </li>
            ))}
          </ul>
        )
      case "ol":
        return (
          <ol key={i} className="mt-5 space-y-2.5">
            {b.items.map((it, j) => (
              <li key={j} className="flex gap-3 text-base leading-[1.9] text-foreground">
                <span className="mt-[0.12em] flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-[15px] font-black text-primary-foreground">
                  {j + 1}
                </span>
                <span>{renderInline(it, location)}</span>
              </li>
            ))}
          </ol>
        )
      case "table":
        return <ArticleTable key={i} header={b.header} rows={b.rows} location={location} />
      case "quote":
        return (
          <div key={i} className="mt-6 rounded-2xl border-l-4 border-accent bg-secondary p-5 leading-[1.85] text-primary md:p-6">
            {b.lines.map((l, j) => (
              <p key={j} className={j > 0 ? "mt-2" : ""}>
                {renderInline(l, location)}
              </p>
            ))}
          </div>
        )
      case "img":
        return (
          <figure key={i} className="mt-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
              <Image src={b.src} alt={b.alt} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
            </div>
            {b.caption && <figcaption className="jp mt-2.5 text-[15px] leading-relaxed text-foreground md:text-base">{jp(b.caption)}</figcaption>}
          </figure>
        )
      case "hr":
        return <hr key={i} className="my-10 border-border" />
      case "cta":
        return <div key={i}>{opts.renderCta?.()}</div>
      case "ec":
        return <div key={i}>{opts.renderEc?.()}</div>
      case "figure":
        return <div key={i}>{opts.renderFigure?.(b)}</div>
      default:
        return null
    }
  })
}

/** 読了目安（日本語は 500 文字/分 で概算） */
export function readingMinutes(body: string): number {
  const chars = body.replace(/\s+/g, "").length
  return Math.max(1, Math.round(chars / 500))
}

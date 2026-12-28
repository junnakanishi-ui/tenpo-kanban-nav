/**
 * カードの枚数に合う並び方を返す（globals.css の .cards-2 / .cards-3）。
 * 2枚・4枚は2列で1枚ずつ大きく、それ以外は最大3列。横4列以上にはしない。
 */
export function cardGrid(count: number): "cards-2" | "cards-3" {
  return count === 2 || count === 4 ? "cards-2" : "cards-3"
}

/** 写真一覧の外枠。中の li には mosaicItem() を付ける */
export const MOSAIC = "grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-5"

/**
 * 写真一覧の i 番目の幅。大きい写真（2列）と小さい写真（3列）を混ぜ、最後の行が余らないようにする。
 * 例：5枚＝2＋3、6枚＝3＋3、7枚＝2＋2＋3、8枚＝2＋3＋3。スマホは2列で、奇数枚なら先頭を横いっぱいに。
 */
export function mosaicItem(i: number, count: number): string {
  const big = count % 3 === 0 ? 0 : count % 3 === 2 ? 2 : Math.min(4, count)
  return `${i < big ? "md:col-span-3" : "md:col-span-2"} ${i === 0 && count % 2 === 1 ? "max-md:col-span-2" : ""}`.trim()
}

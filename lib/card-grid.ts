/**
 * カードの枚数に合う並び方を返す（globals.css の .cards-2 / .cards-3）。
 * 2枚・4枚は2列で1枚ずつ大きく、それ以外は最大3列。横4列以上にはしない。
 */
export function cardGrid(count: number): "cards-2" | "cards-3" {
  return count === 2 || count === 4 ? "cards-2" : "cards-3"
}

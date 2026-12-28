import type { LpEcItem } from "./lp-types"
import { EC_BASE } from "@/data/guides/ec-links"

export type LpEcBlock = { title: string; lead: string; items: LpEcItem[] }

/** 個別に作っている看板ページ（プレート・アクリル・カルプ・ステンレス）の、通販サインシティへの案内 */
export const STATIC_EC: Record<"plate-sign" | "acrylic-sign" | "karup-letter" | "stainless-letter", LpEcBlock> = {
  "plate-sign": {
    title: "アルミ複合板の購入はこちら！",
    lead: "ネット最安に挑戦中です！ 自分で貼る・切る・付ける方へ、板や材料だけを1枚からお届けします。当社が運営する看板の通販サインシティで選べます。",
    items: [
      { name: "アルミ複合板", description: "3mm厚の定番から大きな板まで。好きな大きさに切って届けることもできます。", url: `${EC_BASE}/alumiboard/` },
      { name: "サインプレート", description: "「営業中」「トイレ」「駐車場」など、よく使う表示のできあい品。", url: `${EC_BASE}/wallsign/` },
      { name: "カッティングシート", description: "板に貼って文字やロゴにする、屋外用の色つきシート。", url: `${EC_BASE}/cuttingsheet/` },
      { name: "看板を照らすライト", description: "看板の上から照らすアームライトなど。夜も見えるようになります。", url: `${EC_BASE}/lighting/` },
    ],
  },
  "acrylic-sign": {
    title: "アクリル板・表札の購入はこちら！",
    lead: "ネット最安に挑戦中です！ データをお持ちの方や、板だけ欲しい方は、当社が運営する看板の通販サインシティでそのまま注文できます。",
    items: [
      { name: "アクリルプレート看板", description: "デザインのデータがあれば、大きさを選んでそのまま注文できます。", url: `${EC_BASE}/main/acrylic-plate/index.html` },
      { name: "アクリル板", description: "看板や什器づくりに使う板だけを。色や厚みから選べます。", url: `${EC_BASE}/itazai/01/` },
      { name: "表札", description: "ステンレス・真鍮・ガラス・木など、素材から選べる既製の表札。", url: `${EC_BASE}/kenzai/08/` },
    ],
  },
  "karup-letter": {
    title: "カルプ文字・カルプボードの購入はこちら！",
    lead: "ネット最安に挑戦中です！ ロゴのデータがある方や、板から自分で切り出す方は、当社が運営する看板の通販サインシティをご利用ください。",
    items: [
      { name: "カルプ文字の注文製作", description: "ロゴや文字のデータがあれば、厚みと大きさを決めて注文できます。", url: `${EC_BASE}/main/culp-moji-sign/index.html` },
      { name: "カルプボード", description: "立体文字や展示物の材料になる、軽い発泡の板。", url: `${EC_BASE}/itazai/02/` },
      { name: "看板を照らすライト", description: "立体文字は光を当てると影が出て、夜もくっきり見えます。", url: `${EC_BASE}/lighting/` },
    ],
  },
  "stainless-letter": {
    title: "切文字・ステンレス表札の購入はこちら！",
    lead: "ネット最安に挑戦中です！ 文字と大きさが決まっている方は、当社が運営する看板の通販サインシティでそのまま注文できます。",
    items: [
      { name: "ステンレス切文字", description: "文字・大きさ・仕上げを選んで注文できます。", url: `${EC_BASE}/main/sus304sign/index.html` },
      { name: "ステンレスの表札", description: "事務所や住まいの入口に。文字だけを貼る切文字タイプもあります。", url: `${EC_BASE}/kenzai/08/03/` },
      { name: "ステンレスの銘板", description: "文字を彫り込んで色を入れた、会社やビルの入口向けの金属板。", url: `${EC_BASE}/wallsign/02/` },
    ],
  },
}

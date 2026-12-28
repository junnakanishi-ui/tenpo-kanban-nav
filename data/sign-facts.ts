/** 看板の種類ごとの、夜の見え方と付けやすさ（/sign-types のくらべる表）。金額と日数は data/price-guide.ts を使う */
export type SignFact = { slug: string; night: string; diy: string; rental: string }

export const SIGN_FACTS: SignFact[] = [
  { slug: "plate-sign", night: "ライトを足すと見える", diy: "小さいものなら自分で", rental: "壁にビスで留める" },
  { slug: "acrylic-sign", night: "ライトを足すと見える", diy: "小さいものなら自分で", rental: "両面テープでも付く" },
  { slug: "karup-letter", night: "ライトで影がきれいに出る", diy: "2人いれば自分で", rental: "両面テープでも付く" },
  { slug: "stainless-letter", night: "ライトで光を受けて輝く", diy: "壁の材質しだい", rental: "壁に穴をあけて差し込む" },
  { slug: "channel-letter", night: "文字が光る", diy: "お任せください", rental: "大家さんの許可がいる" },
  { slug: "led-sign", night: "看板の面が光る", diy: "お任せください", rental: "大家さんの許可がいる" },
  { slug: "projecting-sign", night: "光るものと光らないものがある", diy: "お任せください", rental: "大家さんの許可がいる" },
  { slug: "storefront-banner", night: "店の明かりで見える", diy: "自分でひもを結ぶだけ", rental: "工事なしで始められる" },
  { slug: "window-sign", night: "店の明かりで浮かび上がる", diy: "自分で貼れる", rental: "はがせるので始めやすい" },
  { slug: "stand-sign", night: "光るスタンドも選べる", diy: "置くだけ", rental: "工事なしで始められる" },
  { slug: "original-nobori", night: "店の明かりで見える", diy: "ポールに通すだけ", rental: "工事なしで始められる" },
  { slug: "freestanding-sign", night: "光るものも選べる", diy: "お任せください", rental: "敷地の持ち主の許可がいる" },
]

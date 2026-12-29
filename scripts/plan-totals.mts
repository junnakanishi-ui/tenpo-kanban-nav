// @ts-nocheck
// 業種別プラン（data/industries-lp.ts）の合計を、サイトの計算の単価から出す。料金を変えたら、ここで出してから書きかえる
// 使い方（プロジェクトの一番上で）: node --experimental-strip-types --import ./scripts/ts-resolve.mjs scripts/plan-totals.mts
// s＝小さい予算 / m＝標準 / l＝大きい予算。プランの中身を変えたら、下の内訳も直す（2件は内訳に入っていない：医院l・工場l）
import { calcSimulator } from "../lib/price-simulator/calc.ts"
import { calcKarup } from "../data/simulators/karup-letter.ts"
import { calcStainless } from "../data/simulators/stainless-letter.ts"
import { getAcrylicPrice, ACRYLIC_SIZES } from "../data/simulators/acrylic-sign.ts"
const plate = (w: number, h: number) => calcSimulator({ width: w, height: h, qty: 1, designCost: 0, lightCost: 0, finishCost: 0 }).onlyTotalInTax
const karup6 = calcKarup({ color: "white", charType: "english", charHeight: 200, charCount: 6, thickness: "20mm", finish: "sheet", designCost: 0 } as never).onlyTotalInTax
const sus = (n: number, size: string) => calcStainless({ finish: "ヘアライン", mounting: "ボルト出し", thickness: "3mm", size: size as never, charCount: n, spacer: false, withInstall: false }).total
const ac = (key: string) => getAcrylicPrice("transparent", "3mm", key as never, false)
const W = { frost: 3300, text: 7700, print: 8800 }
const banner = 10010, standA1 = 20000, standLed = 57000, board = 6820, one = 33000, two = 66000, DES = 3000
const nobori: Record<number, number> = { 2: 3124, 3: 4290, 5: 6600, 10: 8800 }, pole = 1441
const p45 = 38610, p60 = 46090, l60 = 59950
const ch = (n: number, u: number, f = 1) => Math.round(n * u * f) + 22000
const win = (m2: number) => (m2 - 1) * W.frost + W.text // 1m²は文字、残りはすりガラス調
const P: Record<string, [string, number][]> = {
  "75 飲食s": [["幕", banner], ["スタンド", standA1], ["のぼり3＋ポール", nobori[3] + 3 * pole]],
  "76 飲食m": [["プレート182x60", plate(1820, 600)], ["LED60", l60], ["1名", one]],
  "77 飲食l": [["チャンネル6×30", ch(6, 28000)], ["LED60", l60], ["幕", banner], ["スタンド", standA1], ["2名", two]],
  "141 美容s": [["すりガラス3＋ロゴ1", 3 * W.frost + W.text], ["スタンド", standA1], ["デザイン", DES]],
  "142 美容m": [["カルプ6×20", karup6], ["すりガラス3", 3 * W.frost], ["1名", one]],
  "143 美容l": [["チャンネル6×20", ch(6, 20000)], ["45cm", p45], ["窓3", win(3)], ["2名", two]],
  "207 整骨s": [["幕", banner], ["スタンド", standA1], ["のぼり3", nobori[3]]],
  "208 整骨m": [["LED60", l60], ["窓3", win(3)], ["1名", one]],
  "209 整骨l": [["チャンネル6×20", ch(6, 20000)], ["LED60", l60], ["幕", banner], ["スタンド", standA1], ["2名", two]],
  "273 医院s": [["窓4", win(4)], ["アクリル60x45", ac("60x45") || 0], ["1名", one]],
  "274 医院m": [["ステンレス8×25", sus(8, "H250")], ["LED60", l60], ["窓4", win(4)], ["1名", one]],
  "336 不動産s": [["帯3＋文字1", 3 * W.frost + W.text], ["スタンドA1片面", standA1]],
  "337 不動産m": [["LED60", l60], ["窓4", win(4)], ["のぼり10", nobori[10]], ["1名", one]],
  "338 不動産l": [["プレート360x90", plate(3600, 900)], ["LED60", l60], ["窓3", win(3)], ["スタンド", standA1], ["2名", two]],
  "398 塾s": [["印刷3", 3 * W.print], ["のぼり5", nobori[5]], ["デザイン", DES]],
  "399 塾m": [["60cm", p60], ["窓4", win(4)], ["1名", one]],
  "400 塾l": [["プレート270x60", plate(2700, 600)], ["LED60", l60], ["窓3", win(3)], ["のぼり10", nobori[10]], ["2名", two]],
  "463 会社s": [["文字1", W.text], ["すりガラス6", 6 * W.frost], ["アクリル45x15", ac("45x15") || 0]],
  "464 会社m": [["ステンレス8×20", sus(8, "H200")], ["窓4", win(4)], ["1名", one]],
  "465 会社l": [["チャンネル8×30", ch(8, 28000)], ["ステンレス8×20", sus(8, "H200")], ["窓4", win(4)], ["2名", two]],
  "525 工場s": [["貼り替え", 16500], ["安全表示5枚", 5 * plate(600, 450)], ["1名", one]],
  "526 工場m": [["野立て180x90", 165000], ["プレート360x90", plate(3600, 900)], ["ライト2", 30000], ["基礎・施工", 110000]],
  "590 カフェs": [["黒板", board], ["幕", banner], ["窓1", W.text]],
  "591 カフェm": [["カルプ6×20", karup6], ["45cm", p45], ["黒板", board], ["1名", one]],
  "592 カフェl": [["チャンネル6×20", ch(6, 20000)], ["LED60", l60], ["窓3", win(3)], ["2名", two]],
  "656 居酒屋s": [["幕", banner], ["黒板", board], ["のぼり3", nobori[3]]],
  "657 居酒屋m": [["LED60", l60], ["幕", banner], ["電飾スタンド", standLed], ["1名", one]],
  "658 居酒屋l": [["チャンネル6×20", ch(6, 20000)], ["LED60", l60], ["幕", banner], ["黒板", board], ["2名", two]],
  "722 ラーメンs": [["幕", banner], ["のぼり5", nobori[5]], ["黒板", board]],
  "723 ラーメンm": [["プレート182x60", plate(1820, 600)], ["LED60", l60], ["印刷2", 2 * W.print], ["1名", one]],
  "724 ラーメンl": [["チャンネル6×20", ch(6, 20000)], ["LED60", l60], ["幕", banner], ["のぼり5", nobori[5]], ["2名", two]],
  "788 パンs": [["黒板", board], ["窓1", W.text], ["幕", banner]],
  "789 パンm": [["カルプ6×20", karup6], ["45cm", p45], ["窓2", win(2)], ["1名", one]],
  "790 パンl": [["チャンネル6×20", ch(6, 20000)], ["LED60", l60], ["幕", banner], ["黒板", board], ["2名", two]],
  "854 バーs": [["電飾スタンド", standLed], ["アクリル30x20", ac("30x20") || 0], ["窓1", W.text]],
  "855 バーm": [["LED60", l60], ["電飾スタンド", standLed], ["1名", one]],
  "856 バーl": [["チャンネル6×20裏", ch(6, 20000, 1.1)], ["LED60", l60], ["電飾スタンド", standLed], ["2名", two]],
  "920 歯科s": [["窓4", win(4)], ["アクリル30x20", ac("30x20") || 0], ["スタンド", standA1]],
  "921 歯科m": [["ステンレス6×20", sus(6, "H200")], ["LED60", l60], ["窓4", win(4)], ["1名", one]],
  "922 歯科l": [["チャンネル6×20", ch(6, 20000)], ["小型ポール", 45210], ["基礎", 55000], ["窓4", win(4)], ["2名", two]],
  "986 教室s": [["アクリル30x20", ac("30x20") || 0], ["窓1", W.text], ["のぼり2", nobori[2]]],
  "987 教室m": [["45cm", p45], ["アクリル30x20", ac("30x20") || 0], ["窓2", win(2)], ["1名", one]],
  "988 教室l": [["ステンレス6×20", sus(6, "H200")], ["45cm", p45], ["窓2", win(2)], ["のぼり5", nobori[5]], ["1名", one]],
}
for (const [k, v] of Object.entries(P)) console.log(k.replace(/^\d+ /, "").padEnd(8), String(v.reduce((a, b) => a + b[1], 0)).padStart(8), "|", v.map((x) => x.join(" ")).join(" + "))

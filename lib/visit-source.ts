/**
 * 「どこから来て、どのページを見て、どのボタンから問い合わせたか」を、そのタブの中だけに覚えておく。
 * 問い合わせフォームを送るときに一緒に送り、通知メールに載せる（GA4 が無くても、効いたページがわかる）。
 * 外部には送らない。タブを閉じると消える。
 */
export type VisitSource = {
  /** 最初に開いたページ */
  landing?: string
  /** サイトに来る前にいた場所（検索・ほかのサイト） */
  referrer?: string
  /** 問い合わせページを開く直前に見ていたページ */
  from?: string
  /** 問い合わせに進んだボタンの場所 */
  button?: string
}

const KEY = "tkn_visit"

function read(): VisitSource {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as VisitSource
  } catch {
    return {}
  }
}

function write(v: VisitSource) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(v))
  } catch {
    // 保存できない環境（プライベートモードなど）では何もしない
  }
}

/** ページを開くたびに呼ぶ */
export function rememberPage(path: string) {
  const v = read()
  if (!v.landing) {
    v.landing = path + (window.location.search.includes("utm_") ? window.location.search : "")
    const ref = document.referrer
    if (ref && !ref.startsWith(window.location.origin)) {
      try {
        v.referrer = new URL(ref).hostname
      } catch {
        // URL として読めないものは記録しない
      }
    }
  }
  if (!path.startsWith("/contact")) v.from = path
  write(v)
}

/** 問い合わせに進むボタンが押されたときに呼ぶ */
export function rememberButton(location: string) {
  write({ ...read(), button: location })
}

export function getVisitSource(): VisitSource {
  return read()
}

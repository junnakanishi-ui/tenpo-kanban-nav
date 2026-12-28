/** フォームに添付できる写真の決まり（画面側とサーバー側で同じ値を使う） */
export const PHOTO_MAX_COUNT = 5
/** 縮小したあとの合計。サーバーが一度に受け取れる大きさ（約4.5MB）に、文字の分の余裕を残した値 */
export const PHOTO_MAX_TOTAL = 3.8 * 1024 * 1024
/** 縮小後の写真の長い辺（px） */
export const PHOTO_MAX_EDGE = 1600
export const PHOTO_ACCEPT = "image/jpeg,image/png,image/webp,application/pdf"

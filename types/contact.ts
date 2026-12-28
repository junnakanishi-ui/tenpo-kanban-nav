export type InquiryType = 'production_only' | 'production_with_installation' | 'other'

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  production_only: '製作のみ（取付は自分で／他業者）',
  production_with_installation: '製作＋施工（全国対応）',
  other: 'まだ決めていない・相談したい',
}

export type PreferredContact = 'email' | 'phone'

export const PREFERRED_CONTACT_LABELS: Record<PreferredContact, string> = {
  email: 'メール',
  phone: '電話',
}

export type Timeline = 'asap' | 'within_1m' | 'within_3m' | 'undecided'

export const TIMELINE_LABELS: Record<Timeline, string> = {
  asap: '急ぎ（2週間以内）',
  within_1m: '1ヶ月以内',
  within_3m: '2〜3ヶ月以内',
  undecided: '未定・情報収集中',
}

export type ContactFormValues = {
  // ご相談内容
  signType?: string          // 看板の種類（選択 or 自由入力）
  inquiryType: InquiryType
  timeline?: Timeline | ''
  message?: string

  // 基本情報
  name: string
  email: string
  phone?: string
  companyName?: string
  preferredContact?: PreferredContact

  // 設置場所（都道府県のみ必須）
  postalCode?: string
  prefecture: string
  city?: string
  addressLine?: string

  // ギガファイル便URL(任意)
  gigafileUrl?: string

  // どのページから問い合わせたか（lib/visit-source.ts。通知メールにだけ載せる）
  visit?: {
    landing?: string
    referrer?: string
    from?: string
    button?: string
  }

  // シミュレーター連動用
  simulatorData?: {
    signType?: string          // 看板タイプ
    width?: number             // 横幅(mm)
    height?: number            // 高さ(mm)
    material?: string          // ※実態では未使用（互換のため残す）
    installMethod?: string     // ※実態では未使用（互換のため残す）
    estimatedPrice?: number    // 概算金額(税込)
    qty?: number               // 枚数
    design?: string            // データ（"入稿データあり" / "デザイン作成を依頼"）
    finish?: string            // 仕上げ
    light?: string             // 照明
    choice?: string            // "製作のみ" / "製作＋施工"
    thickness?: string         // 厚み
    bevel?: string             // 面取り
    mount?: string             // 取付金具
    charHeight?: number        // 文字高(mm) ※カルプ文字
    charCount?: number         // 文字数 ※カルプ文字
    charType?: string          // 文字の種類（ローマ字・数字／漢字・かな） ※カルプ文字
    mounting?: string          // 加工 ※ステンレス切文字
    size?: string              // 文字サイズ ※ステンレス切文字
    spacer?: string            // スペーサー ※ステンレス切文字
    options?: string           // 選択内容の要約 ※汎用シミュレーター（新LP）
  }
}

export type ContactApiResponse =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> }

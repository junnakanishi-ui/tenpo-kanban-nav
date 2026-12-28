import type { ContactFormValues } from '@/types/contact'
import { INQUIRY_TYPE_LABELS, PREFERRED_CONTACT_LABELS, TIMELINE_LABELS } from '@/types/contact'
import { EMAIL_SIGNATURE } from './email-signature'
import { SITE_CONTACT } from '@/data/site-contact'

const RULE = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'

function customerLines(values: ContactFormValues): string[] {
  const lines: string[] = []
  lines.push(`お名前: ${values.name}`)
  lines.push(`メールアドレス: ${values.email}`)
  lines.push(`電話番号: ${values.phone || '（未入力）'}`)
  if (values.companyName) lines.push(`法人名/店舗名: ${values.companyName}`)
  if (values.preferredContact) {
    lines.push(`ご希望の連絡方法: ${PREFERRED_CONTACT_LABELS[values.preferredContact]}`)
  }
  const addr = [values.prefecture, values.city, values.addressLine].filter(Boolean).join('')
  lines.push(`設置場所: ${values.postalCode ? `〒${values.postalCode} ` : ''}${addr || '（未入力）'}`)
  return lines
}

function inquiryLines(values: ContactFormValues): string[] {
  const lines: string[] = []
  if (values.signType) lines.push(`看板の種類: ${values.signType}`)
  lines.push(`ご希望: ${INQUIRY_TYPE_LABELS[values.inquiryType]}`)
  if (values.timeline) lines.push(`希望時期: ${TIMELINE_LABELS[values.timeline]}`)
  lines.push('')
  lines.push('--- ご相談内容 ---')
  lines.push(values.message?.trim() ? values.message : '（未入力）')
  return lines
}

/** 添付された写真の数（attached）と、届かなかった数（lost） */
export type PhotoCount = { attached: number; lost: number }

function photoLines({ attached, lost }: PhotoCount, forStaff: boolean): string[] {
  if (!attached && !lost) return []
  const lines = [RULE, '【写真・データの添付】', RULE]
  if (attached) lines.push(forStaff ? `${attached}点（このメールに添付しています）` : `${attached}点を受け取りました。`)
  if (lost) {
    lines.push(
      forStaff
        ? `※ほかに${lost}点が届きませんでした。返信のときに、写真の再送をお願いしてください。`
        : `※${lost}点は受け取れませんでした。お手数ですが、このメールへの返信か公式LINEでお送りください。`
    )
  }
  lines.push('')
  return lines
}

/** どのページから来た問い合わせか（スタッフ宛のメールにだけ載せる） */
function visitLines(values: ContactFormValues): string[] {
  const v = values.visit
  if (!v || !(v.landing || v.from || v.referrer || v.button)) return []
  const lines = [RULE, '【どのページからの問い合わせか】', RULE]
  if (v.referrer) lines.push(`サイトに来る前: ${v.referrer}`)
  if (v.landing) lines.push(`最初に開いたページ: ${v.landing}`)
  if (v.from) lines.push(`直前に見ていたページ: ${v.from}`)
  if (v.button) lines.push(`押したボタン: ${v.button}`)
  lines.push('')
  return lines
}

function simulatorLines(values: ContactFormValues): string[] {
  const sim = values.simulatorData
  if (!sim) return []
  const lines: string[] = []
  lines.push(RULE)
  lines.push('【シミュレーター情報】')
  lines.push(RULE)
  if (sim.signType) lines.push(`看板タイプ: ${sim.signType}`)
  if (sim.width && sim.height) lines.push(`サイズ: ${sim.width}×${sim.height}mm`)
  if (sim.qty) lines.push(`枚数: ${sim.qty}枚`)
  if (sim.design) lines.push(`データ: ${sim.design}`)
  if (sim.thickness) lines.push(`厚み: ${sim.thickness}`)
  if (sim.mounting) lines.push(`加工: ${sim.mounting}`)
  if (sim.size) lines.push(`文字サイズ: ${sim.size}`)
  if (sim.spacer) lines.push(`スペーサー: ${sim.spacer}`)
  if (sim.bevel) lines.push(`面取り: ${sim.bevel}`)
  if (sim.mount) lines.push(`取付金具: ${sim.mount}`)
  if (sim.finish) lines.push(`仕上げ: ${sim.finish}`)
  if (sim.charHeight) lines.push(`文字高: ${sim.charHeight}mm`)
  if (sim.charType) lines.push(`文字の種類: ${sim.charType}`)
  if (sim.charCount) lines.push(`文字数: ${sim.charCount}文字`)
  if (sim.light) lines.push(`照明: ${sim.light}`)
  if (sim.options) lines.push(`選択内容: ${sim.options}`)
  if (sim.choice) lines.push(`ご希望: ${sim.choice}`)
  if (sim.material) lines.push(`素材: ${sim.material}`)
  if (sim.installMethod) lines.push(`取付方法: ${sim.installMethod}`)
  if (sim.estimatedPrice) lines.push(`概算金額: ¥${sim.estimatedPrice.toLocaleString()}（税込）`)
  lines.push('')
  return lines
}

/**
 * 管理者宛メール本文(プレーンテキスト)を生成
 */
export function buildAdminEmailText(values: ContactFormValues, photos: PhotoCount = { attached: 0, lost: 0 }): string {
  const lines: string[] = []

  lines.push('店舗看板ナビからお問い合わせがありました。')
  lines.push('')
  lines.push(RULE)
  lines.push('【お客様情報】')
  lines.push(RULE)
  lines.push(...customerLines(values))
  lines.push('')
  lines.push(RULE)
  lines.push('【お問い合わせ内容】')
  lines.push(RULE)
  lines.push(...inquiryLines(values))
  lines.push('')

  lines.push(...photoLines(photos, true))

  if (values.gigafileUrl) {
    lines.push(RULE)
    lines.push('【ファイル(ギガファイル便)】')
    lines.push(RULE)
    lines.push(values.gigafileUrl)
    lines.push('')
  }

  lines.push(...simulatorLines(values))
  lines.push(...visitLines(values))

  lines.push('')
  lines.push(EMAIL_SIGNATURE)

  return lines.join('\n')
}

/**
 * ユーザー宛サンキューメール本文(プレーンテキスト)を生成
 */
export function buildUserThankYouEmailText(values: ContactFormValues, photos: PhotoCount = { attached: 0, lost: 0 }): string {
  const lines: string[] = []

  lines.push(`${values.name} 様`)
  lines.push('')
  lines.push('この度は店舗看板ナビへお問い合わせいただき、誠にありがとうございます。')
  lines.push('以下の内容でお問い合わせを承りました。')
  lines.push('')
  lines.push('担当者より翌営業日までにご連絡いたしますので、今しばらくお待ちくださいませ。')
  if (!photos.attached) {
    lines.push('設置場所の写真をまだお送りいただいていない場合は、このメールへの返信または公式LINEでお送りいただけると、より具体的なご提案ができます。')
  }
  lines.push(`お急ぎの場合は、お電話(${SITE_CONTACT.telDisplay} / ${SITE_CONTACT.hours.tel})にてお問い合わせください。`)
  lines.push('')
  lines.push('※このメールは自動送信です。')
  lines.push('')
  lines.push(RULE)
  lines.push('【ご入力内容】')
  lines.push(RULE)
  lines.push(...customerLines(values))
  lines.push('')
  lines.push(...inquiryLines(values))
  lines.push('')

  lines.push(...photoLines(photos, false))

  if (values.gigafileUrl) {
    lines.push(RULE)
    lines.push('【添付ファイル(ギガファイル便)】')
    lines.push(RULE)
    lines.push(values.gigafileUrl)
    lines.push('')
  }

  lines.push(...simulatorLines(values))

  lines.push('')
  lines.push(EMAIL_SIGNATURE)

  return lines.join('\n')
}

/**
 * 管理者宛メール件名を生成
 */
export function buildEmailSubject(values: ContactFormValues): string {
  const typeLabel = INQUIRY_TYPE_LABELS[values.inquiryType]
  const sign = values.signType ? `${values.signType}／` : ''
  return `【店舗看板ナビ】${sign}${typeLabel}のお問い合わせ(${values.name}様)`
}

/**
 * ユーザー宛サンキューメール件名を生成
 */
export function buildUserThankYouEmailSubject(): string {
  return '【店舗看板ナビ】お問い合わせを承りました'
}

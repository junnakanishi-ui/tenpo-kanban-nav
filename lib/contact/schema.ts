import { z } from 'zod'

const optionalText = (max: number, msg?: string) =>
  z.string().max(max, msg ?? `${max}文字以内で入力してください`).optional().or(z.literal(''))

export const contactFormSchema = z.object({
  // ご相談内容
  signType: optionalText(100),

  inquiryType: z.enum(['production_only', 'production_with_installation', 'other'], {
    message: 'ご希望を選択してください',
  }),

  timeline: z.enum(['asap', 'within_1m', 'within_3m', 'undecided']).optional().or(z.literal('')),

  message: optionalText(3000, 'ご相談内容は3000文字以内で入力してください'),

  // 基本情報
  name: z
    .string()
    .min(1, 'お名前を入力してください')
    .max(100, 'お名前は100文字以内で入力してください'),

  email: z
    .string()
    .min(1, 'メールアドレスを入力してください')
    .email('正しいメールアドレスを入力してください'),

  phone: z
    .string()
    .regex(/^[\d\-+()\s]*$/, '電話番号の形式が正しくありません')
    .max(20)
    .optional()
    .or(z.literal('')),

  companyName: optionalText(100),

  preferredContact: z.enum(['email', 'phone']).optional(),

  // 設置場所
  postalCode: z
    .string()
    .regex(/^(\d{3}-?\d{4})?$/, '郵便番号は7桁の数字で入力してください(例: 460-0008)')
    .optional()
    .or(z.literal('')),

  prefecture: z.string().min(1, '都道府県を選択してください'),

  city: optionalText(100),

  addressLine: optionalText(200, '住所は200文字以内で入力してください'),

  gigafileUrl: z
    .string()
    .url('正しいURLを入力してください')
    .max(500)
    .optional()
    .or(z.literal('')),

  visit: z
    .object({
      landing: z.string().max(500).optional(),
      referrer: z.string().max(200).optional(),
      from: z.string().max(500).optional(),
      button: z.string().max(500).optional(),
    })
    .optional(),

  simulatorData: z
    .object({
      signType: z.string().optional(),
      width: z.number().optional(),
      height: z.number().optional(),
      material: z.string().optional(),
      installMethod: z.string().optional(),
      estimatedPrice: z.number().optional(),
      qty: z.number().optional(),
      design: z.string().optional(),
      finish: z.string().optional(),
      light: z.string().optional(),
      choice: z.string().optional(),
      thickness: z.string().optional(),
      bevel: z.string().optional(),
      mount: z.string().optional(),
      charHeight: z.number().optional(),
      charCount: z.number().optional(),
      charType: z.string().optional(),
      mounting: z.string().optional(),
      size: z.string().optional(),
      spacer: z.string().optional(),
      options: z.string().max(500).optional(),
    })
    .optional(),
})

export type ContactFormSchema = z.infer<typeof contactFormSchema>

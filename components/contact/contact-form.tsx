'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SITE_CONTACT } from '@/data/site-contact'
import { TextField } from './form-fields/text-field'
import { TextareaField } from './form-fields/textarea-field'
import { RadioGroupField } from './form-fields/radio-group-field'
import { SelectField } from './form-fields/select-field'
import { AddressFields } from './form-fields/address-fields'
import { PhotoField, type AttachedPhoto } from './form-fields/photo-field'
import { LineButton } from '@/components/site/line-button'
import { contactFormSchema } from '@/lib/contact/schema'
import {
  PREFERRED_CONTACT_LABELS,
  TIMELINE_LABELS,
} from '@/types/contact'
import type { ContactFormValues, ContactApiResponse } from '@/types/contact'
import { signTypes } from '@/data/signTypes'
import { trackEvent } from '@/lib/analytics'
import { getVisitSource } from '@/lib/visit-source'

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success' }
  | { status: 'error'; message: string }

type Props = {
  defaultValues?: Partial<ContactFormValues>
}

const INQUIRY_OPTIONS: { value: ContactFormValues['inquiryType']; label: string; description: string }[] = [
  {
    value: 'production_only',
    label: '作るだけ',
    description: '付けるのは自分で、または別の業者さんで',
  },
  {
    value: 'production_with_installation',
    label: '取り付けまで',
    description: '全国どこでも、職人がうかがいます',
  },
  {
    value: 'other',
    label: 'まだ決めていない',
    description: 'どちらがいいかも相談したい',
  },
]

/** 画面では短い言い方にする（通知メールの文言は types/contact.ts の TIMELINE_LABELS） */
const TIMELINE_OPTIONS: { value: keyof typeof TIMELINE_LABELS; label: string }[] = [
  { value: 'asap', label: '2週間以内' },
  { value: 'within_1m', label: '1ヶ月以内' },
  { value: 'within_3m', label: '2〜3ヶ月' },
  { value: 'undecided', label: 'まだ未定' },
]

const PREFERRED_OPTIONS = (
  Object.keys(PREFERRED_CONTACT_LABELS) as Array<keyof typeof PREFERRED_CONTACT_LABELS>
).map((key) => ({
  value: key,
  label: PREFERRED_CONTACT_LABELS[key],
  description: key === 'email' ? '見積もりとご提案をメールでお送りします' : `${SITE_CONTACT.hours.tel} にお電話します`,
}))

const SIGN_TYPE_BASE_OPTIONS = [
  ...signTypes.map((s) => s.name),
  '複数の看板をまとめて相談',
  'わからない・相談して決めたい',
]

/** 内容欄にワンタップで追記できるテンプレート */
const MESSAGE_CHIPS: { label: string; text: string }[] = [
  { label: '＋ サイズ', text: '希望サイズ：横　　cm × 縦　　cm くらい（おおよそでOK）' },
  { label: '＋ 付ける場所', text: '付ける場所：壁／窓／店先／駐車場（当てはまるものを残してください）' },
  { label: '＋ 新規開業', text: '新規開業です。オープン予定：　月　日ごろ' },
  { label: '＋ 看板の交換', text: '今ある看板を新しくしたいです。' },
  { label: '＋ デザインも依頼', text: 'デザインもお願いしたい（ロゴデータ：あり／なし）' },
  { label: '＋ 予算', text: 'ご予算の目安：　　万円くらい' },
]

export function ContactForm({ defaultValues }: Props) {
  const router = useRouter()
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      signType: '',
      inquiryType: 'other',
      timeline: '',
      message: '',
      name: '',
      email: '',
      phone: '',
      companyName: '',
      preferredContact: 'email',
      postalCode: '',
      prefecture: '',
      city: '',
      addressLine: '',
      gigafileUrl: '',
      ...defaultValues,
    },
  })

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = form

  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' })
  const [photos, setPhotos] = useState<AttachedPhoto[]>([])

  // シミュレーターや業種ページから渡された看板名が選択肢に無ければ先頭に追加する
  const signTypeOptions = useMemo(() => {
    const preset = defaultValues?.signType
    const list = preset && !SIGN_TYPE_BASE_OPTIONS.includes(preset) ? [preset, ...SIGN_TYPE_BASE_OPTIONS] : SIGN_TYPE_BASE_OPTIONS
    return list.map((v) => ({ value: v, label: v }))
  }, [defaultValues?.signType])

  const appendToMessage = (text: string) => {
    const current = getValues('message') ?? ''
    if (current.includes(text)) return
    setValue('message', current.trim() ? `${current.replace(/\s+$/, '')}\n${text}` : text, {
      shouldDirty: true,
      shouldValidate: false,
    })
  }

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: 'submitting' })

    try {
      const payload = JSON.stringify({ ...values, visit: getVisitSource() })
      let res: Response
      if (photos.length > 0) {
        const body = new FormData()
        body.append('payload', payload)
        for (const p of photos) body.append('photos', p.file, p.file.name)
        res = await fetch('/api/contact', { method: 'POST', body })
        // 写真の合計が大きすぎて受け取れなかったときは、文章だけで送り直す（問い合わせを失わないため）
        if (res.status === 413) {
          const note = `（写真${photos.length}枚を添付しようとしましたが、大きすぎて送れませんでした）`
          res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...values, message: `${values.message ?? ''}\n${note}`.trim(), visit: getVisitSource() }),
          })
        }
      } else {
        res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
        })
      }

      const data = (await res.json()) as ContactApiResponse

      if (data.ok) {
        trackEvent('contact_submit', {
          inquiryType: values.inquiryType,
          signType: values.signType ?? '',
          hasSimulator: Boolean(values.simulatorData),
          photos: photos.length,
        })
        setSubmitState({ status: 'success' })
        setPhotos([])
        form.reset()
        router.push('/contact/thanks')
      } else {
        setSubmitState({ status: 'error', message: data.error })
      }
    } catch {
      setSubmitState({
        status: 'error',
        message: '通信エラーが発生しました。時間をおいて再度お試しください。',
      })
    }
  }

  if (submitState.status === 'success') {
    return (
      <div role="status" className="rounded-2xl bg-card p-8 text-center ring-1 ring-border md:p-12">
        <h2 className="text-2xl font-black text-primary">送信できました</h2>
        <p className="mt-4 text-base leading-relaxed text-foreground">
          お問い合わせありがとうございます。翌営業日までに、担当者からご連絡します。
        </p>
      </div>
    )
  }

  // 送信できなかったときに、どの欄を直せばよいかをボタンのそばにも出す
  const missing = [
    errors.name && 'お名前',
    errors.email && 'メールアドレス',
    errors.phone && '電話番号',
    errors.prefecture && '都道府県',
    errors.postalCode && '郵便番号',
    errors.gigafileUrl && 'データのURL',
    errors.message && 'ご相談内容',
  ].filter(Boolean)

  const sim = defaultValues?.simulatorData

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* スマホ：写真を送るだけならLINEが早い（PCは横の欄に出す） */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-border lg:hidden">
        <p className="text-lg font-black text-primary">写真を送るだけなら、LINEが早いです</p>
        <p className="mt-1.5 text-base leading-relaxed text-foreground">
          付けたい場所の写真と「こんな看板にしたい」のひとことで大丈夫です。
        </p>
        <LineButton label="LINEで写真を送る" location="contact-form-top" className="mt-4 min-h-[3.25rem] w-full" />
      </div>

      {/* シミュレーター結果カード */}
      {sim && (
        <div className="rounded-2xl bg-secondary p-5 ring-1 ring-primary/15 md:p-7">
          <h2 className="text-xl font-black text-primary">試算で選んだ内容も、一緒に送ります</h2>
          <p className="mt-1.5 text-base leading-relaxed text-foreground">変えたいところがあれば、下の「ご相談内容」に書いてください。</p>
          <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {sim.signType && <SimRow label="看板の種類" value={sim.signType} />}
            {sim.width && sim.height && <SimRow label="大きさ" value={`よこ${sim.width / 10}cm × たて${sim.height / 10}cm`} />}
            {sim.qty && <SimRow label="枚数" value={`${sim.qty}枚`} />}
            {sim.design && <SimRow label="デザイン" value={sim.design} />}
            {sim.material && <SimRow label={sim.charHeight ? 'もとの色' : '板の色'} value={sim.material} />}
            {sim.charHeight && <SimRow label="文字の高さ" value={`${sim.charHeight / 10}cm`} />}
            {sim.charType && <SimRow label="文字の種類" value={sim.charType} />}
            {sim.charCount && <SimRow label="文字の数" value={`${sim.charCount}文字`} />}
            {sim.thickness && <SimRow label="厚み" value={sim.thickness} />}
            {sim.mounting && <SimRow label="付け方" value={sim.mounting} />}
            {sim.size && <SimRow label="文字の高さ" value={sim.size.replace(/^H(\d+)$/, (_, n) => `${Number(n) / 10}cm`)} />}
            {sim.spacer && <SimRow label="壁から浮かせる" value={sim.spacer} />}
            {sim.bevel && <SimRow label="ふちの面取り" value={sim.bevel} />}
            {sim.mount && <SimRow label="付け方" value={sim.mount} />}
            {sim.finish && <SimRow label="仕上げ" value={sim.finish} />}
            {sim.light && <SimRow label="照明" value={sim.light} />}
            {/* 「項目: 内容 / 項目: 内容」の形で受け取るので、1つずつ行に分ける。［ ］の中は担当者向けの仕様名なので画面には出さない */}
            {sim.options?.split(' / ').map((line) => {
              const i = line.indexOf(': ')
              return i > 0 ? <SimRow key={line} label={line.slice(0, i)} value={line.slice(i + 2).replace(/［[^］]*］/g, '')} /> : <SimRow key={line} label="選んだ内容" value={line} />
            })}
            {sim.choice && <SimRow label="どこまで" value={sim.choice} />}
            {sim.estimatedPrice && (
              <SimRow label="金額の目安" value={`¥${sim.estimatedPrice.toLocaleString()}（税込）`} />
            )}
          </dl>
        </div>
      )}

      {/* 1 どんな看板か */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-8">
        <StepHeading step={1} title="どんな看板にしたいですか？" note="わかるところだけで大丈夫。空いたままでも送れます" />
        <div className="space-y-7">
          <PhotoField photos={photos} onChange={setPhotos} />
          <div className="space-y-2.5">
            <TextareaField
              label="ご相談内容"
              rows={5}
              placeholder={'例）美容室の正面に、横2mくらいの看板を付けたいです。来月オープン予定です。\nひとことでも大丈夫。足りないことは、こちらからお聞きします。'}
              error={errors.message?.message}
              {...register('message')}
            />
            <div className="flex flex-wrap gap-2" aria-label="内容のひな形">
              {MESSAGE_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => appendToMessage(chip.text)}
                  className="min-h-10 rounded-full bg-secondary px-4 text-[15px] font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
          <SelectField
            label="看板の種類"
            placeholder="選んでください（わからなくても大丈夫）"
            options={signTypeOptions}
            error={errors.signType?.message}
            {...register('signType')}
          />
          <RadioGroupField
            label="どこまで頼みますか？"
            name="inquiryType"
            options={INQUIRY_OPTIONS}
            value={watch('inquiryType')}
            onChange={(v) =>
              setValue('inquiryType', v as ContactFormValues['inquiryType'], {
                shouldValidate: true,
              })
            }
            error={errors.inquiryType?.message}
          />
          <RadioGroupField
            label="いつごろ欲しいですか？"
            name="timeline"
            options={TIMELINE_OPTIONS}
            columns={4}
            value={watch('timeline') ?? ''}
            onChange={(v) =>
              setValue('timeline', v as ContactFormValues['timeline'], {
                shouldValidate: true,
              })
            }
            error={errors.timeline?.message}
          />
          <details className="group" open={Boolean(errors.gigafileUrl)}>
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 [&::-webkit-details-marker]:hidden">
              ロゴやデザインの大きなデータがある方
              <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="mt-3">
              <TextField
                label="ギガファイル便のURL"
                type="url"
                placeholder="https://xx.gigafile.nu/xxxxx-xxxxxxxx"
                error={errors.gigafileUrl?.message}
                hint="AIデータなど大きなファイルは、ギガファイル便（gigafile.nu）に上げて、出てきたURLを貼ってください。"
                {...register('gigafileUrl')}
              />
            </div>
          </details>
        </div>
      </div>

      {/* 2 お名前と連絡先 */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-8">
        <StepHeading step={2} title="お名前と連絡先" note="お返事に使います" />
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <TextField
              label="お名前"
              required
              placeholder="山田 太郎"
              autoComplete="name"
              error={errors.name?.message}
              {...register('name')}
            />
            <TextField
              label="お店・会社の名前"
              placeholder="○○ベーカリー（開業前でも大丈夫）"
              autoComplete="organization"
              error={errors.companyName?.message}
              {...register('companyName')}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="メールアドレス"
              required
              type="email"
              placeholder="example@example.com"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <TextField
              label="電話番号"
              type="tel"
              placeholder="090-0000-0000"
              autoComplete="tel"
              error={errors.phone?.message}
              hint="電話で話したい方だけ、お書きください"
              {...register('phone')}
            />
          </div>
          <RadioGroupField
            label="お返事の方法"
            name="preferredContact"
            options={PREFERRED_OPTIONS}
            columns={2}
            value={watch('preferredContact') ?? 'email'}
            onChange={(v) =>
              setValue('preferredContact', v as ContactFormValues['preferredContact'], {
                shouldValidate: true,
              })
            }
            error={errors.preferredContact?.message}
          />
        </div>
      </div>

      {/* 3 お店の場所 */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-8">
        <StepHeading step={3} title="お店の場所" note="都道府県だけで大丈夫。取り付けや送料の確認に使います" />
        <AddressFields form={form} />
      </div>

      {/* 送信 */}
      <div className="flex flex-col items-center gap-4 pt-1">
        {missing.length > 0 && (
          <p role="alert" className="w-full max-w-md rounded-xl bg-red-50 px-4 py-3 text-base font-bold leading-relaxed text-red-700 ring-1 ring-red-200">
            あと少しです。{missing.join('・')}をご確認ください。
          </p>
        )}
        {submitState.status === 'error' && (
          <p role="alert" className="w-full max-w-md rounded-xl bg-red-50 px-4 py-3 text-base font-bold leading-relaxed text-red-700 ring-1 ring-red-200">
            {submitState.message}
          </p>
        )}
        <button
          type="submit"
          disabled={submitState.status === 'submitting'}
          className="min-h-[3.75rem] w-full max-w-md rounded-full bg-accent px-7 text-lg font-black text-accent-foreground shadow-md shadow-accent/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitState.status === 'submitting' ? '送っています…' : '無料で見積もり・相談を送る'}
        </button>
        <p className="jp text-center text-base font-bold text-primary">
          翌営業日までにお返事します。<wbr />しつこい営業電話はしません。
        </p>
        <p className="text-center text-[15px] leading-relaxed text-foreground">
          いただいた情報は、お見積もりとご連絡にだけ使います（
          <a href="/privacy" className="underline underline-offset-2 hover:text-accent">
            プライバシーポリシー
          </a>
          ）。
        </p>
      </div>
    </form>
  )
}

function StepHeading({ step, title, note }: { step: number; title: string; note?: string }) {
  return (
    <div className="mb-6 flex items-start gap-3.5">
      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-black text-primary-foreground">
        {step}
      </span>
      <div>
        <h2 className="text-[1.375rem] font-black leading-snug text-primary md:text-2xl">{title}</h2>
        {note && <p className="mt-1 text-base text-foreground">{note}</p>}
      </div>
    </div>
  )
}

function SimRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-primary/10 py-2 text-base">
      <dt className="shrink-0 text-foreground">{label}</dt>
      <dd className="text-right font-bold text-primary">{value}</dd>
    </div>
  )
}

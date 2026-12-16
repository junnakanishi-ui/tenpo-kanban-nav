'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { TextField } from './form-fields/text-field'
import { TextareaField } from './form-fields/textarea-field'
import { RadioGroupField } from './form-fields/radio-group-field'
import { SelectField } from './form-fields/select-field'
import { AddressFields } from './form-fields/address-fields'
import { LineButton } from '@/components/site/line-button'
import { contactFormSchema } from '@/lib/contact/schema'
import {
  INQUIRY_TYPE_LABELS,
  PREFERRED_CONTACT_LABELS,
  TIMELINE_LABELS,
} from '@/types/contact'
import type { ContactFormValues, ContactApiResponse } from '@/types/contact'
import { signTypes } from '@/data/signTypes'
import { trackEvent } from '@/lib/analytics'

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
    label: '製作のみ',
    description: '取付は自分で／別業者で。取付金具・説明書付きでお届け',
  },
  {
    value: 'production_with_installation',
    label: '製作＋施工',
    description: '全国の協力職人が取付まで対応',
  },
  {
    value: 'other',
    label: 'まだ決めていない',
    description: 'どちらが良いかも含めて相談したい',
  },
]

const TIMELINE_OPTIONS = (Object.keys(TIMELINE_LABELS) as Array<keyof typeof TIMELINE_LABELS>).map((key) => ({
  value: key,
  label: TIMELINE_LABELS[key],
}))

const PREFERRED_OPTIONS = (
  Object.keys(PREFERRED_CONTACT_LABELS) as Array<keyof typeof PREFERRED_CONTACT_LABELS>
).map((key) => ({
  value: key,
  label: PREFERRED_CONTACT_LABELS[key],
  description: key === 'email' ? 'メールで見積書・ご提案をお送りします' : '平日 9:00〜18:00 にお電話します',
}))

const SIGN_TYPE_BASE_OPTIONS = [
  ...signTypes.map((s) => s.name),
  '複数の看板をまとめて相談',
  'わからない・相談して決めたい',
]

/** 内容欄にワンタップで追記できるテンプレート */
const MESSAGE_CHIPS: { label: string; text: string }[] = [
  { label: '＋ サイズ', text: '希望サイズ：横　　cm × 縦　　cm くらい（おおよそでOK）' },
  { label: '＋ 設置場所', text: '設置場所：壁面／ガラス面／店頭／駐車場（当てはまるものを残してください）' },
  { label: '＋ 新規開業', text: '新規開業です。オープン予定：　月　日ごろ' },
  { label: '＋ 看板の交換', text: '今ある看板の交換・リニューアルを希望しています。' },
  { label: '＋ デザインも依頼', text: 'デザインもお願いしたい（ロゴデータ：あり／なし）' },
  { label: '＋ 予算', text: 'ご予算の目安：　　万円くらい' },
]

export function ContactForm({ defaultValues }: Props) {
  const router = useRouter()
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      signType: '',
      inquiryType: 'production_only',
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
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      const data = (await res.json()) as ContactApiResponse

      if (data.ok) {
        trackEvent('contact_submit', {
          inquiryType: values.inquiryType,
          signType: values.signType ?? '',
          hasSimulator: Boolean(values.simulatorData),
        })
        setSubmitState({ status: 'success' })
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
      <div className="rounded-2xl bg-card p-8 text-center ring-1 ring-border md:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/15">
          <svg
            className="h-8 w-8 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-6 text-2xl font-black text-primary">送信が完了しました</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          お問い合わせありがとうございます。
          <br />
          内容を確認の上、担当者より翌営業日までにご連絡いたします。
          <br />
          ご入力のメールアドレス宛に自動返信メールをお送りしています。
        </p>
        <button
          type="button"
          onClick={() => setSubmitState({ status: 'idle' })}
          className="mt-8 rounded-full bg-card px-6 py-3 text-sm font-bold text-primary ring-1 ring-primary/30 hover:bg-muted"
        >
          別の問い合わせを送る
        </button>
      </div>
    )
  }

  const sim = defaultValues?.simulatorData

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* LINEショートカット */}
      <div className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-border sm:flex-row sm:items-center sm:justify-between md:px-7">
        <div className="flex items-start gap-4">
          <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl ring-1 ring-border sm:w-28">
            <Image
              src="/images/sign-types/plate-sign/flow/flow-01-inquiry.jpg"
              alt="スマホのチャットで看板について問い合わせる手元"
              fill
              sizes="112px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-black text-primary">写真を送るだけならLINEが早いです</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              設置したい場所の写真と「こんな看板にしたい」の一言でOK。営業時間内なら当日中に概算をお返しします。
              もちろん下のフォームからでも同じ内容を承ります。
            </p>
          </div>
        </div>
        <LineButton label="LINEで写真を送る" location="contact-form-top" className="shrink-0 px-5 py-3 text-xs" />
      </div>

      {/* シミュレーター結果カード */}
      {sim && (
        <div className="rounded-2xl bg-secondary p-5 ring-1 ring-primary/15 md:p-7">
          <p className="text-sm font-bold tracking-widest text-accent">SIMULATOR RESULT</p>
          <h3 className="mt-2 text-lg font-black text-primary">シミュレーターでお選びいただいた内容</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            この内容でお見積もりのご依頼を承ります。修正がある場合は下記の内容欄にご記入ください。
          </p>
          <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {sim.signType && <SimRow label="看板タイプ" value={sim.signType} />}
            {sim.width && sim.height && <SimRow label="サイズ" value={`${sim.width}×${sim.height}mm`} />}
            {sim.qty && <SimRow label="枚数" value={`${sim.qty}枚`} />}
            {sim.design && <SimRow label="データ" value={sim.design} />}
            {sim.material && <SimRow label={sim.charHeight ? '色' : 'タイプ'} value={sim.material} />}
            {sim.charHeight && <SimRow label="文字高" value={`${sim.charHeight}mm`} />}
            {sim.charCount && <SimRow label="文字数" value={`${sim.charCount}文字`} />}
            {sim.thickness && <SimRow label="厚み" value={sim.thickness} />}
            {sim.mounting && <SimRow label="加工" value={sim.mounting} />}
            {sim.size && <SimRow label="文字サイズ" value={sim.size} />}
            {sim.spacer && <SimRow label="スペーサー" value={sim.spacer} />}
            {sim.bevel && <SimRow label="面取り" value={sim.bevel} />}
            {sim.mount && <SimRow label="取付金具" value={sim.mount} />}
            {sim.finish && <SimRow label="仕上げ" value={sim.finish} />}
            {sim.light && <SimRow label="照明" value={sim.light} />}
            {sim.options && <SimRow label="選択内容" value={sim.options} />}
            {sim.choice && <SimRow label="ご希望" value={sim.choice} />}
            {sim.estimatedPrice && (
              <SimRow label="概算金額" value={`¥${sim.estimatedPrice.toLocaleString()}（税込）`} />
            )}
          </dl>
        </div>
      )}

      {/* STEP1 ご相談内容 */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-7">
        <StepHeading step={1} title="ご相談内容" note="わかる範囲でOK。空欄があっても送信できます" />
        <div className="space-y-5">
          <SelectField
            label="看板の種類"
            placeholder="選択してください（未定でもOK）"
            options={signTypeOptions}
            error={errors.signType?.message}
            {...register('signType')}
          />
          <RadioGroupField
            label="ご希望"
            name="inquiryType"
            options={INQUIRY_OPTIONS}
            value={watch('inquiryType')}
            onChange={(v) =>
              setValue('inquiryType', v as ContactFormValues['inquiryType'], {
                shouldValidate: true,
              })
            }
            required
            error={errors.inquiryType?.message}
          />
          <RadioGroupField
            label="希望時期"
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
          <div className="space-y-2">
            <TextareaField
              label="ご相談内容"
              rows={6}
              placeholder={
                '例）美容室の正面に横2mくらいの看板をつけたい。来月オープン予定。写真は後でLINEで送ります。\n一言でも大丈夫です。足りない点はこちらからお聞きします。'
              }
              error={errors.message?.message}
              {...register('message')}
            />
            <div className="flex flex-wrap gap-2" aria-label="内容のテンプレート">
              {MESSAGE_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => appendToMessage(chip.text)}
                  className="rounded-full bg-muted px-3 py-1.5 text-xs font-bold text-primary ring-1 ring-border transition hover:bg-secondary hover:ring-primary/30"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
          <TextField
            label="ギガファイル便URL（写真・ロゴデータ）"
            type="url"
            placeholder="https://xx.gigafile.nu/xxxxx-xxxxxxxx"
            error={errors.gigafileUrl?.message}
            hint="設置場所の写真や入稿データは、ギガファイル便（gigafile.nu）にアップロードしてURLを貼り付けてください。LINEで送っていただいても構いません。"
            {...register('gigafileUrl')}
          />
        </div>
      </div>

      {/* STEP2 お客様情報 */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-7">
        <StepHeading step={2} title="お客様情報" note="ご連絡に必要な最小限だけお聞きします" />
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="お名前"
              required
              placeholder="山田 太郎"
              autoComplete="name"
              error={errors.name?.message}
              {...register('name')}
            />
            <TextField
              label="法人名 / 店舗名"
              placeholder="株式会社○○ / ○○店（開業予定でもOK）"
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
              hint="お電話でのご連絡をご希望の場合のみ"
              {...register('phone')}
            />
          </div>
          <RadioGroupField
            label="ご希望の連絡方法"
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

      {/* STEP3 設置場所 */}
      <div className="rounded-2xl bg-card p-5 ring-1 ring-border md:p-7">
        <StepHeading step={3} title="設置場所" note="都道府県だけで送信できます。施工・送料の確認に使います" />
        <AddressFields form={form} />
      </div>

      {/* 送信エラー */}
      {submitState.status === 'error' && (
        <div className="rounded-lg bg-red-50 p-4 ring-1 ring-red-200">
          <p className="text-sm font-bold text-red-600">{submitState.message}</p>
        </div>
      )}

      {/* 送信ボタン */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitState.status === 'submitting'}
          className="w-full max-w-md rounded-full bg-accent px-7 py-4 text-base font-black text-accent-foreground shadow-md shadow-accent/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 md:text-lg"
        >
          {submitState.status === 'submitting' ? '送信中...' : '無料で見積もり・相談を送る'}
        </button>
        <p className="text-center text-xs text-muted-foreground">
          送信後、翌営業日までに担当者よりご連絡します。しつこい営業電話はしません。
        </p>
        <p className="text-xs text-muted-foreground">
          ご入力いただいた情報は
          <a href="/privacy" className="underline hover:text-primary">
            プライバシーポリシー
          </a>
          に基づき、お見積もり・ご連絡の目的のみに利用します。
        </p>
      </div>
    </form>
  )
}

function StepHeading({ step, title, note }: { step: number; title: string; note?: string }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
        {step}
      </span>
      <div>
        <h3 className="text-lg font-black text-primary">{title}</h3>
        {note && <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>}
      </div>
    </div>
  )
}

function SimRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-primary/10 py-1.5 text-sm">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="text-right font-bold text-primary">{value}</dd>
    </div>
  )
}

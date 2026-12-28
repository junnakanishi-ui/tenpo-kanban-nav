'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { UseFormReturn } from 'react-hook-form'
import { TextField } from './text-field'
import { SelectField } from './select-field'
import { fetchAddressByZipcode } from '@/lib/contact/zipcode'
import { PREFECTURES } from '@/data/prefectures'
import type { ContactFormValues } from '@/types/contact'

type Props = {
  form: UseFormReturn<ContactFormValues>
}

const PREF_OPTIONS = PREFECTURES.map((p) => ({ value: p, label: p }))

/** お店の場所。必要なのは都道府県だけ。番地まで書きたい人だけ、下を開いて入力する */
export function AddressFields({ form }: Props) {
  const [zipLoading, setZipLoading] = useState(false)
  const [zipError, setZipError] = useState<string | null>(null)

  const {
    register,
    setValue,
    formState: { errors },
  } = form

  /** 郵便番号が7桁揃ったら自動で住所検索する（任意入力） */
  const handlePostalCodeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = e.target.value
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/[-\s]/g, '')
      .trim()

    if (normalized.length !== 7 || !/^\d{7}$/.test(normalized)) {
      setZipError(null)
      return
    }

    setZipError(null)
    setZipLoading(true)
    try {
      const result = await fetchAddressByZipcode(normalized)
      if (result) {
        setValue('prefecture', result.prefecture, { shouldValidate: true })
        setValue('city', result.city, { shouldValidate: true })
      } else {
        setZipError('該当する住所が見つかりませんでした。都道府県を選択してください。')
      }
    } catch (err) {
      console.error('[zipcode] fetch error:', err)
      setZipError('住所検索に失敗しました。都道府県を選択してください。')
    } finally {
      setZipLoading(false)
    }
  }

  const postalCodeRegister = register('postalCode')

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField
          label="都道府県"
          required
          placeholder="選んでください"
          options={PREF_OPTIONS}
          autoComplete="address-level1"
          error={errors.prefecture?.message}
          {...register('prefecture')}
        />
        <TextField
          label="市区町村"
          placeholder="名古屋市中区栄"
          autoComplete="address-level2"
          error={errors.city?.message}
          {...register('city')}
        />
      </div>
      <details className="group" open={Boolean(errors.postalCode || errors.addressLine)}>
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-base font-bold text-primary underline underline-offset-4 [&::-webkit-details-marker]:hidden">
          番地まで書く
          <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="郵便番号"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={8}
            placeholder="460-0008"
            error={errors.postalCode?.message}
            hint={zipLoading ? '住所を調べています…' : '7桁を入れると、市区町村まで自動で入ります'}
            {...postalCodeRegister}
            onChange={(e) => {
              postalCodeRegister.onChange(e)
              handlePostalCodeChange(e)
            }}
          />
          <TextField
            label="番地・建物名"
            placeholder="3-5-12 ○○ビル2F"
            autoComplete="address-line1"
            error={errors.addressLine?.message}
            {...register('addressLine')}
          />
        </div>
      </details>
      {zipError && <p className="text-[15px] font-bold text-red-700">{zipError}</p>}
    </div>
  )
}

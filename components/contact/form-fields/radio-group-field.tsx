'use client'

import { forwardRef } from 'react'

type Option = {
  value: string
  label: string
  description?: string
}

type Props = {
  label: string
  name: string
  options: Option[]
  value?: string
  onChange?: (value: string) => void
  required?: boolean
  error?: string
  hint?: string
  columns?: 2 | 3 | 4
}

/** 2・3 はスマホで縦1列。4 は短い言葉の選択肢用で、スマホから2列に並べる */
const COLS: Record<2 | 3 | 4, string> = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-3',
  4: 'grid-cols-2',
}

export const RadioGroupField = forwardRef<HTMLDivElement, Props>(function RadioGroupField(
  { label, name, options, value, onChange, required, error, hint, columns = 3 },
  ref
) {
  return (
    <div ref={ref} className="space-y-2">
      <p className="block text-[15px] font-bold text-primary md:text-base">
        {label}
        {required ? (
          <span className="ml-1.5 rounded bg-accent px-1.5 py-0.5 text-xs font-bold text-accent-foreground">
            必須
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-medium text-foreground">任意</span>
        )}
      </p>
      <div className={`grid gap-2 ${COLS[columns]}`}>
        {options.map((opt) => {
          const checked = value === opt.value
          return (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-4 py-3.5 text-[15px] font-bold transition md:text-base ${
                checked
                  ? 'border-primary bg-secondary text-primary ring-1 ring-primary'
                  : 'border-border bg-card text-primary hover:border-primary/40'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange?.(opt.value)}
                className="mt-1 h-[18px] w-[18px] shrink-0 accent-primary"
              />
              <span>
                {opt.label}
                {opt.description && (
                  <span className="mt-0.5 block text-[15px] font-normal leading-relaxed text-foreground">
                    {opt.description}
                  </span>
                )}
              </span>
            </label>
          )
        })}
      </div>
      {hint && !error && <p className="text-[15px] leading-relaxed text-foreground">{hint}</p>}
      {error && <p className="text-[15px] font-bold text-red-700">{error}</p>}
    </div>
  )
})

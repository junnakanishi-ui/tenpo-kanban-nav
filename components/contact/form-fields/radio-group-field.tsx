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

const COLS: Record<2 | 3 | 4, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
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
          <span className="ml-1.5 rounded bg-accent/15 px-1.5 py-0.5 text-[12px] font-bold text-accent">
            必須
          </span>
        ) : (
          <span className="ml-1.5 text-[12px] font-bold text-muted-foreground">任意</span>
        )}
      </p>
      <div className={`grid grid-cols-1 gap-2 ${COLS[columns]}`}>
        {options.map((opt) => {
          const checked = value === opt.value
          return (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-4 py-3.5 text-[15px] font-bold transition md:text-base ${
                checked
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-card text-primary hover:border-accent/50'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange?.(opt.value)}
                className="mt-1 h-[18px] w-[18px] shrink-0 accent-accent"
              />
              <span>
                {opt.label}
                {opt.description && (
                  <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                    {opt.description}
                  </span>
                )}
              </span>
            </label>
          )
        })}
      </div>
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && <p className="text-xs font-bold text-red-500">{error}</p>}
    </div>
  )
})

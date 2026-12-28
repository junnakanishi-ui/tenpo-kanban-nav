'use client'

import { forwardRef, type SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  required?: boolean
  error?: string
  hint?: string
  options: { value: string; label: string }[]
  placeholder?: string
}

export const SelectField = forwardRef<HTMLSelectElement, Props>(function SelectField(
  { label, required, error, hint, options, placeholder, className, id, ...rest },
  ref
) {
  const inputId = id ?? rest.name

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-[15px] font-bold text-primary md:text-base">
        {label}
        {required ? (
          <span className="ml-1.5 rounded bg-accent px-1.5 py-0.5 text-xs font-bold text-accent-foreground">必須</span>
        ) : (
          <span className="ml-1.5 text-xs font-medium text-foreground">任意</span>
        )}
      </label>
      <div className="relative">
      <select
        ref={ref}
        id={inputId}
        className={`w-full appearance-none rounded-xl bg-card py-3 pl-4 pr-11 text-base text-primary ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-accent ${
          error ? 'ring-2 ring-red-600' : ''
        } ${className ?? ''}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" aria-hidden="true" />
      </div>
      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-[15px] leading-relaxed text-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${inputId}-error`} className="text-[15px] font-bold text-red-700">
          {error}
        </p>
      )}
    </div>
  )
})

'use client'

import { forwardRef, type SelectHTMLAttributes } from 'react'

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
          <span className="ml-1.5 rounded bg-accent/15 px-1.5 py-0.5 text-[12px] font-bold text-accent">必須</span>
        ) : (
          <span className="ml-1.5 text-[12px] font-bold text-muted-foreground">任意</span>
        )}
      </label>
      <select
        ref={ref}
        id={inputId}
        className={`w-full appearance-none rounded-xl bg-card px-4 py-3 text-base text-primary ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-accent ${
          error ? 'ring-red-400' : ''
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
      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${inputId}-error`} className="text-xs font-bold text-red-500">
          {error}
        </p>
      )}
    </div>
  )
})

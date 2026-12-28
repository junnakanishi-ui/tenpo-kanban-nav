'use client'

import { forwardRef, type TextareaHTMLAttributes } from 'react'

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  required?: boolean
  error?: string
  hint?: string
}

export const TextareaField = forwardRef<HTMLTextAreaElement, Props>(function TextareaField(
  { label, required, error, hint, className, id, ...rest },
  ref
) {
  const inputId = id ?? rest.name

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-[15px] font-bold text-primary md:text-base">
        {label}
        {required && (
          <span className="ml-1.5 rounded bg-accent px-1.5 py-0.5 text-xs font-bold text-accent-foreground">
            必須
          </span>
        )}
        {!required && (
          <span className="ml-1.5 text-xs font-medium text-foreground">
            任意
          </span>
        )}
      </label>
      <textarea
        ref={ref}
        id={inputId}
        className={`w-full rounded-xl bg-card px-4 py-3 text-base text-primary ring-1 ring-border placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-accent ${
          error ? 'ring-2 ring-red-600' : ''
        } ${className ?? ''}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...rest}
      />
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

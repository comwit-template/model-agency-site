'use client'

import type { ComponentProps } from 'react'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { FieldGroup } from './field-group'
import styles from './form.module.css'

/** 글을 적는 칸. rows 를 주면 여러 줄을 적는다. */
export function TextRow({
  name,
  label,
  hint,
  error,
  half,
  rows,
  value,
  onChange,
  ...props
}: {
  name: string
  label: string
  hint?: string
  error?: string
  half?: boolean
  rows?: number
  value: string
  onChange(value: string): void
} & Pick<ComponentProps<'input'>, 'type' | 'placeholder' | 'autoComplete' | 'inputMode' | 'min' | 'maxLength' | 'disabled'>) {
  const shared = {
    'aria-labelledby': `label-${name}`,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `error-${name}` : undefined,
    className: styles.input,
    value,
  }
  return (
    <FieldGroup name={name} label={label} hint={hint} error={error} half={half} single>
      {rows ? (
        <Textarea
          {...shared}
          rows={rows}
          style={{ minHeight: `${rows * 1.6 + 1}em` }}
          maxLength={1000}
          placeholder={props.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <Input {...shared} {...props} onChange={(event) => onChange(event.target.value)} />
      )}
    </FieldGroup>
  )
}

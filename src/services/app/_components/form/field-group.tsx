'use client'

import styles from './form.module.css'

/** 이름과 답 한 벌. */
export function FieldGroup({
  name,
  label,
  hint,
  error,
  half = false,
  single = false,
  children,
}: {
  name: string
  label: string
  hint?: string
  error?: string
  /** 넓은 화면에서 반 칸만 쓴다. */
  half?: boolean
  /** 입력칸 하나뿐이면 묶음이라고 읽어 주지 않는다. */
  single?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      role={single ? undefined : 'group'}
      aria-labelledby={single ? undefined : `label-${name}`}
      className={styles.field}
      data-half={half || undefined}
      data-wrong={error ? 'true' : undefined}
    >
      <p id={`label-${name}`}>{label}</p>
      {children}
      {hint ? <p className={styles.quiet}>{hint}</p> : null}
      {error ? (
        <p role="alert" id={`error-${name}`} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

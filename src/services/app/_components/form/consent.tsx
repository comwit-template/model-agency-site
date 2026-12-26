'use client'

import { sampleSite } from '@/lib/site-mode'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { siteCopy, type InquiryKind } from '@/lib/site'
import { FieldGroup } from './field-group'
import styles from './form.module.css'

const { consent } = siteCopy

export function Agree({
  checked,
  onChange,
  children,
}: {
  checked: boolean
  onChange(checked: boolean): void
  children: React.ReactNode
}) {
  return (
    <label className={styles.agree}>
      <Checkbox
        checked={checked}
        onCheckedChange={(next) => onChange(next === true)}
        className="size-5 rounded-none border-ink bg-transparent data-[state=checked]:bg-ink"
      />
      {children}
    </label>
  )
}

export function Consent({
  kind,
  checked,
  error,
  onChange,
}: {
  kind: InquiryKind
  checked: boolean
  error?: string
  onChange(checked: boolean): void
}) {
  return (
    <FieldGroup name="agreed" label="개인정보" error={error}>
      <Agree checked={checked} onChange={onChange}>
        {consent.label}
      </Agree>
      {sampleSite ? <p className={styles.quiet}>실제 접수 시 적용하는 개인정보 수집·이용 안내입니다.</p> : null}
      <dl className={styles.terms}>
        {consent.rows[kind].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.quiet}>
        {sampleSite ? '실제 개인정보는 입력하지 마세요.' : consent.note}
      </p>
    </FieldGroup>
  )
}

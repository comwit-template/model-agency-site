'use client'

import { Button } from '@/lib/components/ui/button'
import { WaxRing } from '../wax-ring'
import styles from './form.module.css'

/** 고르면 빨간 색연필로 동그라미를 치는 답들. */
export function Choices({
  name,
  options,
  picked,
  onPick,
}: {
  name: string
  options: readonly string[]
  picked: readonly string[]
  onPick(option: string): void
}) {
  return (
    <div className={styles.choices}>
      {options.map((option) => (
        <Button
          key={option}
          variant="plain"
          size="none"
          aria-pressed={picked.includes(option)}
          onClick={() => onPick(option)}
        >
          {option}
          {picked.includes(option) ? <WaxRing seed={`${name}-${option}`} shape="dot" /> : null}
        </Button>
      ))}
    </div>
  )
}

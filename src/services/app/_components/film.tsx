'use client'

import type { CSSProperties, ReactNode } from 'react'
import { Button } from '@/lib/components/ui/button'
import type { TalentView } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './film.module.css'
import { WaxRing } from './wax-ring'

/**
 * 검은 필름. 넓은 화면에서는 줄이 옆으로 이어지고, 휴대폰에서는 두 줄이 아래로 이어진다.
 * 칸은 세로로 먼저 채운다: 다섯 줄이면 0, 5, 10번째 칸이 첫 줄이다.
 */
export function Film({
  rows = 1,
  label,
  className,
  children,
}: {
  rows?: number
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn(styles.scroll, className)}>
      <ul aria-label={label} className={styles.film} style={{ '--rows': rows } as CSSProperties}>
        {children}
      </ul>
    </div>
  )
}

/** 필름 한 칸. 누르면 동그라미를 그리고, 다시 누르면 지운다. */
export function FilmFrame({
  talent,
  number,
  picked,
  featured = false,
  off = false,
  eager = false,
  style,
  onPick,
}: {
  talent: TalentView
  /** 1부터 센다. */
  number: number
  picked: boolean
  /** 첫 화면에 우선 노출할 사진. */
  featured?: boolean
  /** 추린 조건에 맞지 않는 사람. */
  off?: boolean
  eager?: boolean
  style?: CSSProperties
  onPick(): void
}) {
  const { image } = talent.frames[number - 1]
  return (
    <li className={styles.cell} data-featured={featured || undefined} data-off={off || undefined} style={style}>
      <Button
        variant="plain"
        size="none"
        aria-pressed={picked}
        aria-label={`${talent.name}, ${talent.height}cm, ${number}번 칸`}
        disabled={off}
        className={styles.frame}
        onClick={onPick}
      >
        <img
          src={image.thumb ?? image.url}
          alt=""
          width={image.width}
          height={image.height}
          loading={eager ? undefined : 'lazy'}
          decoding="async"
          draggable={false}
        />
        {picked ? <WaxRing seed={`${talent.id}-${number}`} /> : null}
      </Button>
      <span aria-hidden="true" className={styles.edge}>
        <span>{number}</span>
        <span>{talent.roman}</span>
        <span>{talent.height}</span>
      </span>
    </li>
  )
}

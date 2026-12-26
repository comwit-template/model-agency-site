'use client'

import Link from 'next/link'
import { XIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, type TalentView } from '@/lib/site'
import { useSheet } from '@/services/app/state/sheet'
import styles from './casting-bar.module.css'
import { useContent } from './use-content'
import { usePicks } from './use-picks'
import { WaxRing } from './wax-ring'

const { sheet: copy, label } = siteCopy

/** 화면 아래에 붙어 있는 줄. 키와 분야로 추리고, 동그라미 친 사람을 모아 보여 준다. */
export function CastingBar({ talents, shown, home = false }: { talents: TalentView[]; shown: number; home?: boolean }) {
  const { fields } = useContent()
  const sheet = useSheet((state) => ({
    height: state.height,
    field: state.field,
    actions: state.actions,
  }))
  const { picks } = usePicks()
  const heights = [...new Set(talents.map(({ height }) => Math.floor(height / 10) * 10))].sort()
  // 아무도 고르지 않은 분야는 눌러도 빈 화면이라 보여 주지 않는다.
  const used = fields.filter((field) => talents.some((talent) => talent.fields.includes(field)))
  const filtered = sheet.height !== null || sheet.field !== null
  const picked = picks.flatMap(({ id, number }) => {
    const talent = talents.find((one) => one.id === id)
    return talent ? [{ talent, image: talent.frames[number - 1]?.image ?? talent.portrait }] : []
  })
  return (
    <div className={styles.bar} data-home={home || undefined}>
      <div className={styles.filters}>
        <div role="group" aria-label={copy.height}>
          <span aria-hidden="true">{copy.height}(cm)</span>
          {heights.map((height) => (
            <Button
              key={height}
              variant="plain"
              size="none"
              aria-label={`${height}대`}
              aria-pressed={sheet.height === height}
              onClick={() => sheet.actions.filter({ height: sheet.height === height ? null : height })}
            >
              <span className={styles.number}>{height}</span>대
            </Button>
          ))}
        </div>
        <div role="group" aria-label={copy.field}>
          <span aria-hidden="true">{copy.field}</span>
          {used.map((field) => (
            <Button
              key={field}
              variant="plain"
              size="none"
              aria-pressed={sheet.field === field}
              onClick={() => sheet.actions.filter({ field: sheet.field === field ? null : field })}
            >
              {field}
            </Button>
          ))}
        </div>
        {filtered ? (
          <Button
            variant="plain"
            size="none"
            className={styles.reset}
            onClick={() => sheet.actions.filter({ height: null, field: null })}
          >
            <XIcon className="size-3.5" />
            모두 보기
          </Button>
        ) : null}
        <span role="status" className={styles.shown}>
          {filtered ? (shown ? `${shown}명` : '0명') : ''}
        </span>
      </div>
      {picked.length ? (
        <Link href="/picks" className={styles.tray}>
          <span className={styles.faces}>
            {picked.slice(-4).map(({ talent, image }) => (
              <span key={talent.id}>
                <img src={image.thumb ?? image.url} alt="" width={image.width} height={image.height} />
                <WaxRing seed={`tray-${talent.id}`} shape="dot" />
              </span>
            ))}
          </span>
          <span className={styles.names}>{picked.map(({ talent }) => talent.name).join(', ')}</span>
          <strong>후보 {picked.length}명 · {label.casting}</strong>
        </Link>
      ) : (
        <p className={styles.hint}>{filtered && !shown ? copy.none : copy.hint}</p>
      )}
    </div>
  )
}

'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, type TalentView } from '@/lib/site'
import { usePicks, WaxRing } from '@/services/app/_components'
import styles from './model-detail.module.css'

export function Profile({ talent }: { talent: TalentView }) {
  const { picks, actions } = usePicks()
  const pick = picks.find((one) => one.id === talent.id)
  const { id, name, roman, height, fields, sizes, dayOff, portrait } = talent
  const circle = () =>
    pick ? actions.remove(id) : actions.toggle({ id, number: 0 })
  return (
    <section className={styles.profile}>
      <div className={styles.portrait}>
        <img
          src={portrait.url}
          alt={name}
          width={portrait.width}
          height={portrait.height}
          fetchPriority="high"
        />
        {pick?.number === 0 ? (
          <WaxRing seed={`${id}-0`} shape="portrait" className={styles.ring} />
        ) : null}
      </div>
      <div className={styles.facts}>
        <h1>
          {roman}
          <span>{name}</span>
        </h1>
        <dl>
          <div>
            <dt>{siteCopy.sheet.height}</dt>
            <dd data-number>{height} cm</dd>
          </div>
          {sizes.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd data-number={/^\d+$/.test(value) || undefined}>{value}</dd>
            </div>
          ))}
          <div>
            <dt>{siteCopy.sheet.field}</dt>
            <dd>{fields.join(', ')}</dd>
          </div>
        </dl>
        {dayOff ? (
          <p>
            <span>쉬는 날</span>
            {dayOff}
          </p>
        ) : null}
        <div className={styles.actions}>
          <Button variant="plain" size="none" aria-pressed={Boolean(pick)} onClick={circle}>
            {pick ? '섭외 후보에서 제외' : '섭외 후보에 추가'}
          </Button>
          {pick ? <Link href="/picks">{siteCopy.label.casting}</Link> : null}
        </div>
      </div>
    </section>
  )
}

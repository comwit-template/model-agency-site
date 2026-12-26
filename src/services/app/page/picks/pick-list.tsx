'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import type { TalentView } from '@/lib/site'
import { WaxRing } from '@/services/app/_components'
import { useSheet } from '@/services/app/state/sheet'
import styles from './picks.module.css'

/** 동그라미 친 그 칸을 크게 뽑아 늘어놓는다. */
export function PickList({ picked }: { picked: { talent: TalentView; number: number }[] }) {
  const sheet = useSheet((state) => ({ actions: state.actions }))
  return (
    <ul className={styles.list}>
      {picked.map(({ talent, number }) => {
        const { id, name, roman, height } = talent
        const image = talent.frames[number - 1]?.image ?? talent.portrait
        return (
          <li key={id}>
            <Link href={`/models/${id}`} className={styles.print}>
              <img src={image.url} alt={name} width={image.width} height={image.height} />
              <WaxRing seed={`${id}-${number}`} className={styles.ring} />
            </Link>
            <p>
              <strong>{roman}</strong>
              <span>{name}</span>
              <span className={styles.height}>{height}</span>
              <Button
                variant="plain"
                size="none"
                aria-label={`${name} 섭외 후보에서 제외`}
                onClick={() => sheet.actions.remove(id)}
              >
                제외
              </Button>
            </p>
          </li>
        )
      })}
    </ul>
  )
}

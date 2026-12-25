'use client'

import type { TalentView } from '@/lib/site'
import { Film, FilmFrame, usePicks } from '@/services/app/_components'
import styles from './model-detail.module.css'

export function Frames({ talent }: { talent: TalentView }) {
  const { picks, actions } = usePicks()
  const pick = picks.find((one) => one.id === talent.id)
  return (
    <Film label={`${talent.name} 필름`} className={styles.film}>
      {talent.frames.map((_, index) => (
        <FilmFrame
          key={index}
          talent={talent}
          number={index + 1}
          picked={pick?.number === index + 1}
          onPick={() => actions.toggle({ id: talent.id, number: index + 1 })}
        />
      ))}
    </Film>
  )
}

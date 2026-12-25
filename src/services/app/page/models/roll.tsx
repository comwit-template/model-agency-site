'use client'

import Link from 'next/link'
import type { TalentView } from '@/lib/site'
import { Film, FilmFrame, usePicks, WaxRing } from '@/services/app/_components'
import styles from './models.module.css'

/** 모델 한 명이 필름 한 줄이다. 이름과 프로필은 상세로 가고, 칸을 누르면 후보에 담는다. */
export function Roll({ talent }: { talent: TalentView }) {
  const { picks, actions } = usePicks()
  const pick = picks.find((one) => one.id === talent.id)
  const { id, name, roman, height, fields, portrait } = talent
  return (
    <article className={styles.roll}>
      <Link href={`/models/${id}`} className={styles.who}>
        <span className={styles.print}>
          <img
            src={portrait.thumb ?? portrait.url}
            alt={name}
            width={portrait.width}
            height={portrait.height}
            loading="lazy"
          />
          {pick?.number === 0 ? (
            <WaxRing seed={`${id}-0`} shape="portrait" className={styles.ring} />
          ) : null}
        </span>
        <span className={styles.name}>
          <h2>{roman}</h2>
          <span>{name}</span>
          <span className={styles.height}>{height}</span>
          <span className={styles.fields}>{fields.join(', ')}</span>
        </span>
      </Link>
      {talent.frames.length ? (
        <Film label={`${name} 필름`} className={styles.film}>
          {talent.frames.map((_, index) => (
            <FilmFrame
              key={index}
              talent={talent}
              number={index + 1}
              picked={pick?.number === index + 1}
              onPick={() => actions.toggle({ id, number: index + 1 })}
            />
          ))}
        </Film>
      ) : null}
    </article>
  )
}

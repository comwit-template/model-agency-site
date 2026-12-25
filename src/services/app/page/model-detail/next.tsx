'use client'

import Link from 'next/link'
import type { TalentView } from '@/lib/site'
import styles from './model-detail.module.css'

/** 전신 사진과 다음 모델. */
export function Next({ talent, next }: { talent: TalentView; next?: TalentView }) {
  const { full, name } = talent
  return (
    <section className={styles.last} data-full={full ? true : undefined}>
      {full ? (
        <img
          src={full.url}
          alt={`${name} 전신`}
          width={full.width}
          height={full.height}
          loading="lazy"
        />
      ) : null}
      {next ? (
        <Link href={`/models/${next.id}`}>
          <span>다음 모델</span>
          <img
            src={next.portrait.thumb ?? next.portrait.url}
            alt=""
            width={next.portrait.width}
            height={next.portrait.height}
            loading="lazy"
          />
          <strong>{next.roman}</strong>
        </Link>
      ) : null}
    </section>
  )
}

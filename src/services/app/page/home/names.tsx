'use client'

import Link from 'next/link'
import type { TalentView } from '@/lib/site'
import styles from './names.module.css'

/** 이름만 크게 늘어놓는다. 가리키면 얼굴이 나온다. */
export function Names({ talents }: { talents: TalentView[] }) {
  return (
    <section className={styles.names}>
      <h2 className="sr-only">이름으로 보기</h2>
      <ul>
        {talents.map(({ id, name, roman, height, portrait }) => (
          <li key={id}>
            <Link href={`/models/${id}`}>
              <img
                src={portrait.thumb ?? portrait.url}
                alt=""
                width={portrait.width}
                height={portrait.height}
                loading="lazy"
              />
              <strong>{roman}</strong>
              <span>{name}</span>
              <span className={styles.height}>{height}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

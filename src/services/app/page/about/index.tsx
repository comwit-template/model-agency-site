'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { useContent, WidePhoto } from '@/services/app/_components'
import styles from './about.module.css'

export default function AboutPage() {
  const { about } = useContent()
  const [first, ...rest] = about.body.split(/\n\s*\n/)
  return (
    <div className={styles.page}>
      <h1 className="sr-only">{siteCopy.label.about}</h1>
      <WidePhoto
        image={about.photo}
        tall={about.photoTall}
        alt="촬영을 마치고 함께 걸어 나오는 모델들"
        eager
      />
      <div className={styles.text}>
        <p className={styles.lead}>{first}</p>
        {rest.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      {about.scenes.length ? (
        <div className={styles.scenes}>
          {about.scenes.map(({ label, image }) => (
            <figure key={image.url} style={{ '--r': image.width / image.height } as CSSProperties}>
              <img
                src={image.url}
                alt={label}
                width={image.width}
                height={image.height}
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      ) : null}
      {about.steps.length ? (
        <section className={styles.steps}>
          <h2>섭외 순서</h2>
          <ol>
            {about.steps.map(({ title, body }, index) => (
              <li key={title}>
                <span>{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <Link href="/">섭외 후보 고르기</Link>
        </section>
      ) : null}
    </div>
  )
}

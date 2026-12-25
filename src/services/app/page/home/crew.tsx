'use client'

import { useContent, WidePhoto } from '@/services/app/_components'
import styles from './crew.module.css'

export function Crew() {
  const { hero } = useContent()
  return (
    <section className={styles.crew}>
      <h2>{hero.body}</h2>
      <WidePhoto
        image={hero.photo}
        tall={hero.photoTall}
        alt="촬영이 끝난 뒤 계단에 모여 앉은 모델들"
      />
    </section>
  )
}

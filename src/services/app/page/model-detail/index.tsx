'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { firstTalents } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { useTalent } from '@/services/app/state/talent'
import { Frames } from './frames'
import styles from './model-detail.module.css'
import { Next } from './next'
import { Profile } from './profile'

export default function ModelDetail() {
  const { id } = useParams<{ id?: string }>()
  const talent = useTalent((state) => ({
    detail: state.detail.suspend(id ?? keepPreviousKey),
    list: state.list.load(firstTalents),
  }))
  const item = talent.detail.data
  if (!item) return id == null && !talent.detail.isSuccess ? null : <NotFound />
  const { items } = talent.list.data
  const at = items.findIndex((one) => one.id === item.id)
  const next = items.length > 1 ? items[(at + 1) % items.length] : undefined
  return (
    <article key={item.id}>
      <Profile talent={item} />
      {item.frames.length ? <Frames talent={item} /> : null}
      <Next talent={item} next={next} />
    </article>
  )
}

function NotFound() {
  return (
    <div className={styles.missing}>
      <h1>모델을 찾을 수 없습니다</h1>
      <Link href="/models">모델 모두 보기</Link>
    </div>
  )
}

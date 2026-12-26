'use client'

import Link from 'next/link'
import { firstTalents, siteCopy } from '@/lib/site'
import { Sent, usePicks } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { useTalent } from '@/services/app/state/talent'
import { CastingForm } from './casting-form'
import { PickList } from './pick-list'
import styles from './picks.module.css'

/** 동그라미 친 사람만 모아 촬영 날짜와 내용을 함께 보낸다. */
export default function PicksPage() {
  const talent = useTalent((state) => ({ list: state.list.suspend(firstTalents) }))
  const { picks, ready } = usePicks()
  const inquiry = useInquiry((state) => ({ sent: state.sent }))
  // 숨기거나 지운 모델은 빠진다.
  const picked = picks.flatMap(({ id, number }) => {
    const found = talent.list.data.items.find((one) => one.id === id)
    return found ? [{ talent: found, number }] : []
  })
  if (inquiry.sent?.input.kind === 'casting')
    return (
      <div className={styles.sent}>
        <h1 className="sr-only">{siteCopy.label.casting}</h1>
        <Sent sent={inquiry.sent} />
      </div>
    )
  return (
    <div className={styles.page}>
      <h1>
        {siteCopy.label.casting} {ready ? <span>{picked.length}명</span> : null}
      </h1>
      {picked.length ? (
        <>
          <PickList picked={picked} />
          <CastingForm talents={picked.map((pick) => pick.talent)} />
        </>
      ) : ready ? (
        <div className={styles.empty}>
          <p>선택한 섭외 후보가 없습니다.</p>
          <Link href="/">섭외 후보 고르기</Link>
        </div>
      ) : (
        <div className={styles.empty} />
      )}
    </div>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { dateLabel, siteCopy, type InquiryInput } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { useInquiry, type SentInquiry } from '@/services/app/state/inquiry'
import styles from './form.module.css'

const { form, label } = siteCopy
const received = {
  casting: '섭외 문의를 접수했습니다',
  apply: '지원서를 접수했습니다',
  contact: '일반 문의를 접수했습니다',
}
const answers = {
  casting: '모델별 촬영 가능 일정을 확인한 뒤 기재하신 연락처로 답변드립니다. 섭외는 아직 확정되지 않았습니다.',
  apply: '지원서를 검토한 뒤 기재하신 연락처로 답변드립니다.',
  contact: '문의 내용을 확인한 뒤 기재하신 연락처로 답변드립니다.',
} as const

function rowsOf(input: InquiryInput): [string, string][] {
  if (input.kind === 'casting')
    return [
      [form.date.label, dateLabel(input.date)],
      [form.fields.label, input.fields.join(', ')],
      [form.place.name, input.place],
      [form.castingNote.label, input.note],
      [form.company.name, input.company],
    ]
  if (input.kind === 'apply')
    return [
      [form.birthYear.label, `${input.birthYear}년`],
      [form.height.label, `${input.height}cm`],
      [form.link.name, input.link],
      ['보호자', input.guardian ? `${input.guardian.name}, ${input.guardian.phone}` : ''],
      [form.applyNote.name, input.note],
    ]
  return [
    [form.contactNote.label, input.note],
    [form.company.name, input.company],
  ]
}

/** 보낸 내용을 그대로 다시 보여 준다. */
export function Sent({ sent }: { sent: SentInquiry }) {
  const inquiry = useInquiry((state) => ({ actions: state.actions }))
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])
  const { input, names, photoCount, failedPhotos } = sent
  const rows = [
    [label.picks, names.join(', ')],
    ...rowsOf(input),
    ['사진', photoCount ? `${photoCount}장` : ''],
    [form.name.label, input.name],
    [form.phone.label, input.phone],
    [form.email.name, input.email],
  ].filter(([, value]) => value)
  return (
    <div className={styles.sent}>
      <h2 ref={title} tabIndex={-1}>
        {sampleSite ? '입력 내용 확인' : received[input.kind]}
      </h2>
      <p>
        {sampleSite
          ? '실제로 접수되지 않았습니다. 입력 내용은 이 브라우저에만 남습니다.'
          : answers[input.kind]}
      </p>
      {failedPhotos ? (
        <p role="alert" className={styles.error}>
          사진 {failedPhotos}장을 {sampleSite ? '읽지 못했습니다.' : '첨부하지 못했습니다. 연락드릴 때 보내 주세요.'}
        </p>
      ) : null}
      <dl>
        {rows.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <Button variant="plain" size="none" className={styles.again} onClick={inquiry.actions.reset}>
        다시 쓰기
      </Button>
    </div>
  )
}

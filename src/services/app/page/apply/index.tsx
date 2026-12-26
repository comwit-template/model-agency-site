'use client'

import { siteCopy } from '@/lib/site'
import { Sent, useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ApplyForm } from './apply-form'
import styles from './apply.module.css'

export default function ApplyPage() {
  const { apply } = useContent()
  const inquiry = useInquiry((state) => ({ sent: state.sent }))
  return (
    <div className={styles.page}>
      <header>
        <h1>모델 {siteCopy.label.apply}</h1>
        <p>{apply.body}</p>
        <ul className={styles.promise}>
          {siteCopy.promise.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <ul>
          {apply.rules.map((text, index) => (
            <li key={index}>{text}</li>
          ))}
        </ul>
      </header>
      {inquiry.sent?.input.kind === 'apply' ? <Sent sent={inquiry.sent} /> : <ApplyForm />}
    </div>
  )
}

'use client'

import Link from 'next/link'
import { sampleSite } from '@/lib/site-mode'
import { Sent, useContent, usePicks, WidePhoto } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company, contact } = useContent()
  const { picks } = usePicks()
  const inquiry = useInquiry((state) => ({ sent: state.sent }))
  return (
    <div className={styles.page}>
      <header>
        <h1>{contact.title}</h1>
        <p>{contact.body}</p>
        {picks.length ? (
          <Link href="/picks">선택한 모델 섭외 문의</Link>
        ) : (
          <Link href="/">섭외 후보 고르기</Link>
        )}
        {sampleSite && company.email === 'hello@example.com' ? null : (
          <address>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            {company.phone ? <a href={`tel:${company.phone}`}>{company.phone}</a> : null}
            <span>{company.address}</span>
          </address>
        )}
        <WidePhoto
          image={contact.photo}
          tall={contact.photoTall}
          alt="라이트박스 위의 필름과 빨간 색연필"
          sizes="42vw"
          eager
        />
      </header>
      {inquiry.sent?.input.kind === 'contact' ? <Sent sent={inquiry.sent} /> : <ContactForm />}
    </div>
  )
}

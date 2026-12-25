'use client'

import Link from 'next/link'
import { Sent, useContent, WidePhoto } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company, contact } = useContent()
  const inquiry = useInquiry((state) => ({ sent: state.sent }))
  return (
    <div className={styles.page}>
      <header>
        <h1>{contact.title}</h1>
        <p>{contact.body}</p>
        <Link href="/">필름에서 고르기</Link>
        <address>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          {company.phone ? <a href={`tel:${company.phone}`}>{company.phone}</a> : null}
          <span>{company.address}</span>
        </address>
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

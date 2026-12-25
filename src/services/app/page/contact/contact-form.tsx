'use client'

import type { FormEvent } from 'react'
import { contactSchema, formatPhone, siteCopy } from '@/lib/site'
import { Consent, SendBar, TextRow, useAnswers } from '@/services/app/_components'
import formStyles from '@/services/app/_components/form/form.module.css'
import { useInquiry } from '@/services/app/state/inquiry'

const { form: copy, submit } = siteCopy
const EMPTY = { note: '', name: '', phone: '', company: '', email: '', agreed: false }

export function ContactForm() {
  const { answers, errors, form, answer, check } = useAnswers(EMPTY)
  const inquiry = useInquiry((state) => ({ actions: state.actions }))

  async function send(event: FormEvent) {
    event.preventDefault()
    const input = check(contactSchema.safeParse({ kind: 'contact', ...answers }))
    if (input) await inquiry.actions.send(input)
  }

  return (
    <form ref={form} noValidate onSubmit={send} className={formStyles.form}>
      <TextRow
        name="note"
        label={copy.contactNote.label}
        rows={5}
        error={errors.note}
        value={answers.note}
        onChange={(value) => answer('note', value)}
      />
      <TextRow
        name="name"
        label={copy.name.label}
        autoComplete="name"
        half
        error={errors.name}
        value={answers.name}
        onChange={(value) => answer('name', value)}
      />
      <TextRow
        name="phone"
        label={copy.phone.label}
        type="tel"
        placeholder={copy.phone.placeholder}
        autoComplete="tel"
        half
        error={errors.phone}
        value={answers.phone}
        onChange={(value) => answer('phone', formatPhone(value))}
      />
      <TextRow
        name="company"
        label={copy.company.label}
        autoComplete="organization"
        half
        error={errors.company}
        value={answers.company}
        onChange={(value) => answer('company', value)}
      />
      <TextRow
        name="email"
        label={copy.email.label}
        type="email"
        placeholder={copy.email.placeholder}
        autoComplete="email"
        half
        error={errors.email}
        value={answers.email}
        onChange={(value) => answer('email', value)}
      />
      <Consent
        kind="contact"
        checked={answers.agreed}
        error={errors.agreed}
        onChange={(checked) => answer('agreed', checked)}
      />
      <SendBar>{submit.contact}</SendBar>
    </form>
  )
}

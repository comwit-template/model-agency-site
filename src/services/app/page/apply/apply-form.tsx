'use client'

import { useState, type FormEvent } from 'react'
import { applySchema, formatPhone, needsGuardian, siteCopy } from '@/lib/site'
import {
  Agree,
  Consent,
  FieldGroup,
  PhotoPicker,
  SendBar,
  TextRow,
  useAnswers,
  type PickedPhoto,
} from '@/services/app/_components'
import formStyles from '@/services/app/_components/form/form.module.css'
import { useInquiry } from '@/services/app/state/inquiry'

const { form: copy, submit } = siteCopy
const EMPTY = {
  name: '',
  phone: '',
  birthYear: '',
  height: '',
  email: '',
  link: '',
  note: '',
  'guardian.name': '',
  'guardian.phone': '',
  'guardian.agreed': false,
  agreed: false,
}
const digits = (value: string, max: number) => value.replace(/\D/g, '').slice(0, max)
const number = (value: string) => (value ? Number(value) : undefined)

export function ApplyForm() {
  const { answers, errors, form, answer, check } = useAnswers(EMPTY)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const inquiry = useInquiry((state) => ({ actions: state.actions }))
  // 네 자리를 다 적기 전에는 묻지 않는다.
  const minor = answers.birthYear.length === 4 && needsGuardian(Number(answers.birthYear))

  async function send(event: FormEvent) {
    event.preventDefault()
    const input = check(
      applySchema.safeParse({
        kind: 'apply',
        ...answers,
        birthYear: number(answers.birthYear),
        height: number(answers.height),
        guardian: minor
          ? {
              name: answers['guardian.name'],
              phone: answers['guardian.phone'],
              agreed: answers['guardian.agreed'],
            }
          : null,
      }),
    )
    if (input) await inquiry.actions.send(input, { photos: photos.map(({ file }) => file) })
  }

  return (
    <form ref={form} noValidate onSubmit={send} className={formStyles.form}>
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
        name="birthYear"
        label={copy.birthYear.label}
        inputMode="numeric"
        placeholder={copy.birthYear.placeholder}
        half
        error={errors.birthYear}
        value={answers.birthYear}
        onChange={(value) => answer('birthYear', digits(value, 4))}
      />
      <TextRow
        name="height"
        label={copy.height.label}
        inputMode="numeric"
        placeholder={copy.height.placeholder}
        half
        error={errors.height}
        value={answers.height}
        onChange={(value) => answer('height', digits(value, 3))}
      />
      {minor ? (
        <>
          <TextRow
            name="guardian.name"
            label={copy.guardianName.label}
            half
            error={errors['guardian.name']}
            value={answers['guardian.name']}
            onChange={(value) => answer('guardian.name', value)}
          />
          <TextRow
            name="guardian.phone"
            label={copy.guardianPhone.label}
            type="tel"
            placeholder={copy.phone.placeholder}
            half
            error={errors['guardian.phone']}
            value={answers['guardian.phone']}
            onChange={(value) => answer('guardian.phone', formatPhone(value))}
          />
          <FieldGroup name="guardian.agreed" label="보호자 동의" error={errors['guardian.agreed']}>
            <Agree
              checked={answers['guardian.agreed']}
              onChange={(checked) => answer('guardian.agreed', checked)}
            >
              {copy.guardianAgreed}
            </Agree>
          </FieldGroup>
        </>
      ) : null}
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
      <TextRow
        name="link"
        label={copy.link.label}
        half
        error={errors.link}
        value={answers.link}
        onChange={(value) => answer('link', value)}
      />
      <FieldGroup name="photos" label={copy.photos.label} hint={copy.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>
      <TextRow
        name="note"
        label={copy.applyNote.label}
        rows={3}
        error={errors.note}
        value={answers.note}
        onChange={(value) => answer('note', value)}
      />
      <Consent
        kind="apply"
        checked={answers.agreed}
        error={errors.agreed}
        onChange={(checked) => answer('agreed', checked)}
      />
      <SendBar>{submit.apply}</SendBar>
    </form>
  )
}

'use client'

import type { FormEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { kstToday } from '@/lib/kst'
import { castingSchema, formatPhone, siteCopy, type TalentView } from '@/lib/site'
import {
  Choices,
  Consent,
  FieldGroup,
  SendBar,
  TextRow,
  useAnswers,
  useContent,
  WaxRing,
} from '@/services/app/_components'
import { DateInput } from '@/lib/components/ui/date-input'
import { useInquiry } from '@/services/app/state/inquiry'
import formStyles from '@/services/app/_components/form/form.module.css'
import styles from './picks.module.css'

const { form: copy, submit } = siteCopy

const EMPTY = {
  date: '',
  fields: [] as string[],
  note: '',
  place: '',
  company: '',
  name: '',
  phone: '',
  email: '',
  agreed: false,
}

export function CastingForm({ talents }: { talents: TalentView[] }) {
  const { fields } = useContent()
  const { answers, errors, form, answer, check } = useAnswers(EMPTY)
  const inquiry = useInquiry((state) => ({ actions: state.actions }))
  const open = answers.date === 'open'

  async function send(event: FormEvent) {
    event.preventDefault()
    const input = check(
      castingSchema.safeParse({ kind: 'casting', talents: talents.map(({ id }) => id), ...answers }),
    )
    if (input) await inquiry.actions.send(input, { names: talents.map(({ name }) => name) })
  }

  return (
    <form ref={form} noValidate onSubmit={send} className={`${formStyles.form} ${styles.form}`}>
      <FieldGroup name="date" label={copy.date.label} error={errors.date}>
        <div className={styles.date}>
          <DateInput
            aria-labelledby="label-date"
            aria-describedby={errors.date ? 'error-date' : undefined}
            className={formStyles.input}
            value={open ? '' : answers.date}
            min={kstToday()}
            placeholder="날짜 고르기"
            onChange={(event) => answer('date', event.target.value)}
          />
          <Button
            variant="plain"
            size="none"
            aria-pressed={open}
            onClick={() => answer('date', open ? '' : 'open')}
          >
            {copy.date.open}
            {open ? <WaxRing seed="date-open" shape="dot" /> : null}
          </Button>
        </div>
      </FieldGroup>
      <FieldGroup
        name="fields"
        label={`${copy.fields.label} (${copy.fields.hint})`}
        error={errors.fields}
      >
        <Choices
          name="fields"
          options={fields}
          picked={answers.fields}
          onPick={(field) =>
            answer(
              'fields',
              answers.fields.includes(field)
                ? answers.fields.filter((one) => one !== field)
                : [...answers.fields, field],
            )
          }
        />
      </FieldGroup>
      <TextRow
        name="note"
        label={copy.castingNote.label}
        placeholder={copy.castingNote.placeholder}
        rows={4}
        error={errors.note}
        value={answers.note}
        onChange={(value) => answer('note', value)}
      />
      <TextRow
        name="place"
        label={copy.place.label}
        placeholder={copy.place.placeholder}
        half
        error={errors.place}
        value={answers.place}
        onChange={(value) => answer('place', value)}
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
        name="email"
        label={copy.email.label}
        type="email"
        placeholder={copy.email.placeholder}
        autoComplete="email"
        error={errors.email}
        value={answers.email}
        onChange={(value) => answer('email', value)}
      />
      <Consent
        kind="casting"
        checked={answers.agreed}
        error={errors.agreed}
        onChange={(checked) => answer('agreed', checked)}
      />
      <SendBar>{submit.casting}</SendBar>
    </form>
  )
}

'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, type SiteContent } from '@/lib/site'
import {
  AdminPageHeader,
  AdminSection,
  PhotoPair,
} from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { SceneList } from './scene-list'
import { StepList } from './step-list'

const COMPANY = [
  ['name', '회사 이름'],
  ['email', '이메일'],
  ['phone', '전화번호'],
  ['instagram', '인스타그램 아이디'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['address', '주소'],
] as const
const OPTIONAL = ['phone', 'instagram']
const lines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean)

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [fields, setFields] = useState(content.fields.join('\n'))
  const [rules, setRules] = useState(content.apply.rules.join('\n'))
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, hero, about, apply, contact } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'hero' | 'about' | 'apply' | 'contact'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...draft,
      fields: lines(fields),
      apply: { ...apply, rules: lines(rules) },
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="정보와 화면" action={saveButton} />

      <AdminSection title="이름과 연락처">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={!OPTIONAL.includes(key)}
              className={key === 'address' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection title="첫 화면" description="필름에 넣을 칸은 모델마다 “첫 화면”을 켜서 골라요.">
        <TextField label="필름 아래의 문장" helperText="줄을 바꾸면 화면에서도 바뀌어요." required>
          <Textarea
            rows={2}
            value={hero.body}
            maxLength={80}
            onChange={(event) => patch('hero', { body: event.target.value })}
          />
        </TextField>
        <PhotoPair
          label="모두 있는 사진"
          image={hero.photo}
          tall={hero.photoTall}
          onChange={({ image = hero.photo, tall = hero.photoTall }) =>
            patch('hero', { photo: image, photoTall: tall })
          }
        />
        <TextField
          label="분야"
          helperText="한 줄에 하나씩. 모델을 추리는 단추와 섭외 문의에서 고르는 답으로 나와요."
          required
        >
          <Textarea rows={6} value={fields} onChange={(event) => setFields(event.target.value)} />
        </TextField>
      </AdminSection>

      <AdminSection title="소개">
        <TextField label="소개 글" helperText="빈 줄을 넣으면 문단이 나뉘어요. 첫 문단은 크게 나와요." required>
          <Textarea
            rows={8}
            value={about.body}
            maxLength={800}
            onChange={(event) => patch('about', { body: event.target.value })}
          />
        </TextField>
        <PhotoPair
          label="소개 사진"
          image={about.photo}
          tall={about.photoTall}
          onChange={({ image = about.photo, tall = about.photoTall }) =>
            patch('about', { photo: image, photoTall: tall })
          }
        />
      </AdminSection>

      <AdminSection title="현장 사진" description="소개 글 아래에 자르지 않고 나란히 놓여요.">
        <SceneList scenes={about.scenes} onChange={(scenes) => patch('about', { scenes })} />
      </AdminSection>

      <AdminSection title="섭외 순서">
        <StepList steps={about.steps} onChange={(steps) => patch('about', { steps })} />
      </AdminSection>

      <AdminSection title="지원">
        <TextField label="안내" required>
          <Textarea
            rows={2}
            value={apply.body}
            maxLength={200}
            onChange={(event) => patch('apply', { body: event.target.value })}
          />
        </TextField>
        <TextField label="지원 받는 기준" helperText="한 줄에 하나씩 적어 주세요." required>
          <Textarea rows={4} value={rules} onChange={(event) => setRules(event.target.value)} />
        </TextField>
      </AdminSection>

      <AdminSection title="문의">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="제목" required>
            <Input
              value={contact.title}
              maxLength={40}
              onChange={(event) => patch('contact', { title: event.target.value })}
            />
          </TextField>
          <TextField label="덧붙이는 말" required>
            <Input
              value={contact.body}
              maxLength={120}
              onChange={(event) => patch('contact', { body: event.target.value })}
            />
          </TextField>
        </div>
        <PhotoPair
          label="문의 사진"
          image={contact.photo}
          tall={contact.photoTall}
          onChange={({ image = contact.photo, tall = contact.photoTall }) =>
            patch('contact', { photo: image, photoTall: tall })
          }
        />
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}

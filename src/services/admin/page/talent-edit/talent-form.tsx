'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Chip } from '@/lib/components/ui/chip'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import type { ImageAsset } from '@/lib/image'
import { talentSchema, type TalentInput, type TalentView } from '@/lib/site'
import { AdminSection, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { useAdminTalent } from '@/services/admin/state/talent'
import { FrameList } from './frame-list'

type Draft = Omit<TalentInput, 'height' | 'sizes' | 'portrait'> & {
  height: string
  /** 한 줄에 "신발: 245" 처럼 적는다. */
  sizes: string
  portrait: ImageAsset | null
}
const EMPTY: Draft = {
  name: '',
  roman: '',
  height: '',
  fields: [],
  sizes: '상의:\n하의:\n어깨:\n소매:\n안쪽 기장:\n신발:\n머리:\n눈:',
  dayOff: '',
  portrait: null,
  full: null,
  frames: [],
  published: true,
}
const toDraft = ({ id: _id, ...talent }: TalentView): Draft => ({
  ...talent,
  height: String(talent.height),
  sizes: talent.sizes.map(({ label, value }) => `${label}: ${value}`).join('\n'),
})
const readSizes = (text: string) =>
  text.split('\n').flatMap((line) => {
    const [label, ...rest] = line.split(':')
    const value = rest.join(':').trim()
    return label.trim() && value ? [{ label: label.trim(), value }] : []
  })

export function TalentForm({ talent }: { talent: TalentView | null }) {
  const [draft, setDraft] = useState<Draft>(talent ? toDraft(talent) : EMPTY)
  const [error, setError] = useState<string | null>(null)
  const state = useAdminTalent((s) => ({ isSaving: s.isSaving, actions: s.actions }))
  const site = useAdminSite((s) => ({ content: s.content.load() }))
  // 홈페이지에서 지운 분야라도 이 모델에 남아 있으면 보여 줘야 뺄 수 있다.
  const fields = [...new Set([...(site.content.data?.fields ?? []), ...draft.fields])]
  const patch = (change: Partial<Draft>) => setDraft((current) => ({ ...current, ...change }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.portrait) return setError('프로필 사진을 넣어 주세요.')
    const parsed = talentSchema.safeParse({
      ...draft,
      height: draft.height ? Number(draft.height) : undefined,
      sizes: readSizes(draft.sizes),
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (parsed.success) await state.actions.save(talent?.id ?? null, parsed.data)
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminSection title="이름과 키">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="이름" required>
            <Input
              value={draft.name}
              maxLength={12}
              onChange={(event) => patch({ name: event.target.value })}
            />
          </TextField>
          <TextField label="로마자 이름" required>
            <Input
              value={draft.roman}
              maxLength={24}
              placeholder="Yoon Iseo"
              onChange={(event) => patch({ roman: event.target.value })}
            />
          </TextField>
          <TextField label="키 (cm)" required>
            <Input
              value={draft.height}
              inputMode="numeric"
              onChange={(event) =>
                patch({ height: event.target.value.replace(/\D/g, '').slice(0, 3) })
              }
            />
          </TextField>
        </div>
        <div role="group" aria-label="분야" className="space-y-2">
          <p className="text-label font-semibold">분야</p>
          <div className="flex flex-wrap gap-2">
            {fields.map((field) => {
              const on = draft.fields.includes(field)
              return (
                <Button
                  key={field}
                  variant={on ? 'default' : 'outline'}
                  aria-pressed={on}
                  onClick={() =>
                    patch({
                      fields: on
                        ? draft.fields.filter((one) => one !== field)
                        : [...draft.fields, field],
                    })
                  }
                >
                  {field}
                </Button>
              )
            })}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="치수" helperText="한 줄에 하나씩 “신발: 245”처럼 적어 주세요. 값이 없는 줄은 나오지 않아요.">
            <Textarea
              rows={8}
              value={draft.sizes}
              onChange={(event) => patch({ sizes: event.target.value })}
            />
          </TextField>
          <TextField label="쉬는 날" helperText="비우면 화면에 나오지 않아요.">
            <Textarea
              rows={3}
              value={draft.dayOff}
              maxLength={80}
              onChange={(event) => patch({ dayOff: event.target.value })}
            />
          </TextField>
        </div>
      </AdminSection>

      <AdminSection title="프로필과 전신">
        <div className="flex flex-wrap items-start gap-4">
          <div className="w-[200px] space-y-2">
            <PhotoField
              label="프로필"
              image={draft.portrait}
              className="[&_button]:aspect-[4/5]"
              onChange={(portrait) => patch({ portrait })}
            />
            <p className="text-label text-muted-foreground">프로필 (4:5)</p>
          </div>
          <div className="w-[167px] space-y-2">
            <PhotoField
              label="전신"
              image={draft.full}
              className="[&_button]:aspect-[2/3]"
              onChange={(full) => patch({ full })}
            />
            <div className="flex items-center justify-between">
              <p className="text-label text-muted-foreground">전신 (2:3)</p>
              {draft.full ? (
                <Button variant="ghost" size="sm" onClick={() => patch({ full: null })}>
                  빼기
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </AdminSection>

      <AdminSection
        title="필름"
        description="쉬는 모습을 가로 3:2 사진으로 넣어 주세요. “첫 화면”을 켠 칸이 홈의 필름 다섯 줄에 들어가고, “동그라미”를 켠 칸에는 처음 온 손님에게 빨간 동그라미를 쳐서 보여 줘요."
      >
        <FrameList frames={draft.frames} onChange={(frames) => patch({ frames })} />
      </AdminSection>

      <AdminSection title="보여 주기">
        <label className="flex items-center justify-between gap-4 text-body-sm font-semibold">
          <span className="flex items-center gap-2">
            홈페이지에 공개
            {draft.published ? null : (
              <Chip size="sm" variant="soft" tone="warning">
                숨김
              </Chip>
            )}
          </span>
          <Switch
            checked={draft.published}
            onCheckedChange={(published) => patch({ published })}
          />
        </label>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-between">
        {talent ? (
          <Button
            variant="ghost"
            className="text-destructive-strong"
            disabled={state.isSaving}
            onClick={() => state.actions.remove(talent.id)}
          >
            지우기
          </Button>
        ) : null}
        <Button type="submit" size="lg" className="ml-auto" disabled={state.isSaving}>
          {state.isSaving ? '저장 중…' : talent ? '저장' : '등록'}
        </Button>
      </div>
    </form>
  )
}

'use client'

import { Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { SiteContent } from '@/lib/site'

type Step = SiteContent['about']['steps'][number]
const MAX = 6

export function StepList({
  steps,
  onChange,
}: {
  steps: Step[]
  onChange(steps: Step[]): void
}) {
  const replace = (index: number, change: Partial<Step>) =>
    onChange(steps.map((item, i) => (i === index ? { ...item, ...change } : item)))
  return (
    <>
      <ul className="space-y-3">
        {steps.map((step, index) => (
          <li key={index} className="grid grid-cols-[1fr_auto] gap-2 sm:grid-cols-[160px_1fr_auto]">
            <Input
              aria-label={`${index + 1}번째 순서`}
              value={step.title}
              maxLength={16}
              onChange={(event) => replace(index, { title: event.target.value })}
            />
            <div className="max-sm:col-span-2 max-sm:row-start-2">
              <Input
                aria-label={`${index + 1}번째 순서 설명`}
                value={step.body}
                maxLength={120}
                onChange={(event) => replace(index, { body: event.target.value })}
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`${step.title || `${index + 1}번째 순서`} 빼기`}
              onClick={() => onChange(steps.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </li>
        ))}
      </ul>
      {steps.length < MAX ? (
        <Button variant="outline" onClick={() => onChange([...steps, { title: '', body: '' }])}>
          순서 추가
        </Button>
      ) : null}
    </>
  )
}

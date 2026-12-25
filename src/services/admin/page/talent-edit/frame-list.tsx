'use client'

import { ArrowLeftIcon, ArrowRightIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import type { TalentInput } from '@/lib/site'
import { AddPhotos, PhotoField } from '@/services/admin/_components'

type Frame = TalentInput['frames'][number]
const MAX = 36

/** 필름 칸. 첫 화면에 넣을 칸과 처음에 동그라미를 칠 칸을 고른다. */
export function FrameList({
  frames,
  onChange,
}: {
  frames: Frame[]
  onChange(frames: Frame[]): void
}) {
  const replace = (index: number, change: Partial<Frame>) =>
    onChange(frames.map((frame, i) => (i === index ? { ...frame, ...change } : frame)))
  function move(index: number, to: number) {
    const next = [...frames]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
      {frames.map((frame, index) => (
        <div key={frame.image.url + index} className="space-y-2">
          <PhotoField
            label={`${index + 1}번 칸`}
            image={frame.image}
            className="[&_button]:aspect-[3/2] [&_img]:object-cover"
            onChange={(image) => replace(index, { image })}
          />
          <div className="flex flex-wrap items-center">
            <label className="flex min-h-9 cursor-pointer items-center gap-1.5 text-label font-semibold">
              <Checkbox
                checked={frame.home}
                onCheckedChange={(checked) => replace(index, { home: checked === true })}
              />
              첫 화면
            </label>
            <label className="ml-2 flex min-h-9 cursor-pointer items-center gap-1.5 text-label font-semibold">
              <Checkbox
                checked={frame.mark}
                onCheckedChange={(checked) => replace(index, { mark: checked === true })}
              />
              동그라미
            </label>
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto size-7"
              aria-label={`${index + 1}번 칸 앞으로`}
              disabled={index === 0}
              onClick={() => move(index, index - 1)}
            >
              <ArrowLeftIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              aria-label={`${index + 1}번 칸 뒤로`}
              disabled={index === frames.length - 1}
              onClick={() => move(index, index + 1)}
            >
              <ArrowRightIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              aria-label={`${index + 1}번 칸 빼기`}
              onClick={() => onChange(frames.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </div>
        </div>
      ))}
      <AddPhotos
        room={MAX - frames.length}
        className="aspect-[3/2]"
        onAdd={(images) =>
          onChange([
            ...frames,
            ...images.map((image) => ({ image, home: true, mark: false })),
          ])
        }
      />
    </div>
  )
}

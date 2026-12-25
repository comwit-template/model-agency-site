'use client'

import { Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { SiteContent } from '@/lib/site'
import { AddPhotos, PhotoField } from '@/services/admin/_components'

type Scene = SiteContent['about']['scenes'][number]
const MAX = 8

export function SceneList({
  scenes,
  onChange,
}: {
  scenes: Scene[]
  onChange(scenes: Scene[]): void
}) {
  const replace = (index: number, change: Partial<Scene>) =>
    onChange(scenes.map((scene, i) => (i === index ? { ...scene, ...change } : scene)))
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
      {scenes.map((scene, index) => (
        <div key={scene.image.url + index} className="space-y-2">
          <PhotoField
            label={scene.label || `현장 사진 ${index + 1}`}
            image={scene.image}
            className="[&_button]:aspect-[3/2]"
            onChange={(image) => replace(index, { image })}
          />
          <div className="flex gap-2">
            <Input
              aria-label={`현장 사진 ${index + 1} 설명`}
              value={scene.label}
              maxLength={30}
              onChange={(event) => replace(index, { label: event.target.value })}
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label={`현장 사진 ${index + 1} 빼기`}
              onClick={() => onChange(scenes.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </div>
        </div>
      ))}
      <AddPhotos
        room={MAX - scenes.length}
        className="aspect-[3/2]"
        onAdd={(images) =>
          onChange([
            ...scenes,
            ...images.map((image, i) => ({ image, label: `현장 사진 ${scenes.length + i + 1}` })),
          ])
        }
      />
    </div>
  )
}

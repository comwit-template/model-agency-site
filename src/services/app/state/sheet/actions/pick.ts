import { action } from '@comwit/state'
import { z } from 'zod'
import { toast } from '@/lib/components/ui/toast'
import { PICK_LIMIT, talentId } from '@/lib/site'
import { sheet } from '../model'
import type { Pick, SheetActions } from '../types'

type Filter = Parameters<SheetActions['filter']>[0]
const KEY = 'site:picks'
const saved = z
  .array(z.object({ id: talentId, number: z.number().int().min(0).max(99) }))
  .max(PICK_LIMIT)

export const pickActions = action<SheetActions>(({ state }) => {
  class PickActions {
    private model = state(sheet)

    private keep(picks: Pick[]) {
      this.model.picks = picks
      try {
        localStorage.setItem(KEY, JSON.stringify(picks))
      } catch {
        // 저장을 막은 브라우저에서도 이 화면을 보는 동안은 후보가 남는다.
      }
    }

    restore() {
      try {
        this.model.picks = saved.parse(JSON.parse(localStorage.getItem(KEY) ?? '[]'))
      } catch {
        this.model.picks = []
      }
      this.model.ready = true
    }

    toggle(pick: Pick) {
      const { picks } = this.model
      const same = picks.find(({ id }) => id === pick.id)
      if (same?.number === pick.number) return this.keep(picks.filter((one) => one !== same))
      if (same) return this.keep(picks.map((one) => (one === same ? pick : one)))
      if (picks.length >= PICK_LIMIT) {
        toast.error(`후보는 ${PICK_LIMIT}명까지 선택할 수 있습니다.`)
        return
      }
      this.keep([...picks, pick])
    }

    remove(id: string) {
      this.keep(this.model.picks.filter((one) => one.id !== id))
    }

    clear() {
      this.keep([])
    }

    filter({ height = this.model.height, field = this.model.field }: Filter) {
      this.model.height = height
      this.model.field = field
    }
  }
  return new PickActions()
})

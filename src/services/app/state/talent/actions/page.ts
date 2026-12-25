import { action } from '@comwit/state'
import { talent } from '../model'
import type { TalentActions } from '../types'

export const pageActions = action<TalentActions>(({ state }) => {
  class PageActions {
    private model = state(talent)
    setPage(page: number) {
      this.model.page = page
    }
  }
  return new PageActions()
})

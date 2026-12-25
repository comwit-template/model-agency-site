import type { Query } from '@comwit/state'
import type { TalentView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export type TalentState = {
  list: Query<Pageable<TalentView>, PageRequest>
  detail: Query<TalentView | null, string, TalentView>
  page: number
}
export type TalentActions = {
  setPage(page: number): void
}

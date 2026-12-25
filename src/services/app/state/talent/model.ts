import { keepPreviousData, model, query, type QuerySeedContext } from '@comwit/state'
import { TALENTS_PER_PAGE, type TalentView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'
import { talentApi } from '../source'
import type { TalentState } from './types'

export const talent = model<TalentState>({
  list: query<Pageable<TalentView>, PageRequest>({
    initialData: { items: [], total: 0, page: 1, limit: TALENTS_PER_PAGE, totalPages: 0 },
    queryFn: (input) => talentApi.findAll(input),
    placeholderData: keepPreviousData,
  }),
  // 목록 항목이 곧 상세라서 목록에서 넘어오면 기다리지 않고 그린다.
  detail: query<TalentView | null, string, TalentView>({
    initialData: null,
    queryFn: (id) => talentApi.find(id),
    seed: (id, { state }: QuerySeedContext<TalentState>) =>
      state.list.data.items.find((item) => item.id === id),
  }),
  page: 1,
})

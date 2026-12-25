import { keepPreviousData, model, query } from '@comwit/state'
import type { TalentView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'
import { talent as api } from '@/services/admin/api/talent'
import type { TalentState } from './types'

export const talent = model<TalentState>({
  list: query<Pageable<TalentView>, PageRequest>({
    initialData: { items: [], total: 0, page: 1, limit: 20, totalPages: 0 },
    queryFn: (pageable) => api.findAll(pageable),
    placeholderData: keepPreviousData,
  }),
  detail: query<TalentView | null, string>({
    initialData: null,
    queryFn: (id) => api.find(id),
  }),
  page: 1,
  isSaving: false,
})

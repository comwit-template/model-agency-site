import type { TalentView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface TalentAPI {
  /** 공개한 모델을 관리자가 정한 순서로. */
  findAll: (query: PageRequest) => Promise<Pageable<TalentView>>
  /** 없거나 숨긴 모델이면 null. */
  find: (id: string) => Promise<TalentView | null>
}

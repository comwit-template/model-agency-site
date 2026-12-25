import type { TalentInput, TalentView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminTalentAPI {
  /** 숨긴 모델까지 모두. */
  findAll: (pageable: PageRequest) => Promise<Pageable<TalentView>>
  find: (id: string) => Promise<TalentView | null>
  /** id 가 null 이면 새로 등록한다. */
  save: (id: string | null, input: TalentInput) => Promise<string>
  /** 바로 앞이나 뒤의 모델과 자리를 바꾼다. */
  move: (id: string, to: 'up' | 'down') => Promise<void>
  remove: (id: string) => Promise<void>
}

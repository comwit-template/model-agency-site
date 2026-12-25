'use server'

import { z } from 'zod'
import { TALENTS_PER_PAGE, type TalentView } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { talentRepository, type Pageable, type PageRequest } from '@/server/repository'
import { presentTalent } from '@/server/site'

const query = z.object({
  page: z.number().int().min(1).max(10000),
  limit: z.number().int().min(1).max(TALENTS_PER_PAGE),
})

async function _findAll(input: PageRequest): Promise<Pageable<TalentView>> {
  const parsed = query.safeParse(input)
  if (!parsed.success) throw new ActionError('모델을 찾지 못했어요.')
  const found = await talentRepository.findAll({ publishedOnly: true }, parsed.data)
  return { ...found, items: found.items.map(presentTalent) }
}

export const findAll = createAction(_findAll)

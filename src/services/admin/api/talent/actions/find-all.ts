'use server'

import type { TalentView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { talentRepository, type Pageable, type PageRequest } from '@/server/repository'
import { presentTalent } from '@/server/site'

async function _findAll(pageable: PageRequest): Promise<Pageable<TalentView>> {
  await requireAdmin()
  const found = await talentRepository.findAll({ publishedOnly: false }, pageable)
  return { ...found, items: found.items.map(presentTalent) }
}

export const findAll = createAction(_findAll)

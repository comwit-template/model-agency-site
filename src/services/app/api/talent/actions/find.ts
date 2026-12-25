'use server'

import { talentId, type TalentView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { talentRepository } from '@/server/repository'
import { presentTalent } from '@/server/site'

async function _find(id: string): Promise<TalentView | null> {
  if (!talentId.safeParse(id).success) return null
  const talent = await talentRepository.findById(id)
  return talent?.published ? presentTalent(talent) : null
}

export const find = createAction(_find)

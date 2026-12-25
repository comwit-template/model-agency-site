'use server'

import type { TalentView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { talentRepository } from '@/server/repository'
import { presentTalent } from '@/server/site'

async function _find(id: string): Promise<TalentView | null> {
  await requireAdmin()
  const talent = await talentRepository.findById(id)
  return talent && presentTalent(talent)
}

export const find = createAction(_find)

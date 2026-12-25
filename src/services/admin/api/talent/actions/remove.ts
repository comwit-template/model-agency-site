'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { talentRepository } from '@/server/repository'

async function _remove(id: string): Promise<void> {
  await requireAdmin()
  await talentRepository.remove(id)
}

export const remove = createAction(_remove)

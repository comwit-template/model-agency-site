'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { talentRepository } from '@/server/repository'

async function _move(id: string, to: 'up' | 'down'): Promise<void> {
  await requireAdmin()
  await talentRepository.move(id, to === 'up' ? 'up' : 'down')
}

export const move = createAction(_move)

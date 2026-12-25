'use server'

import { talentSchema, type TalentInput } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { talentRepository } from '@/server/repository'

async function _save(id: string | null, input: TalentInput): Promise<string> {
  await requireAdmin()
  const parsed = talentSchema.safeParse(input)
  if (!parsed.success) throw new ActionError(parsed.error.issues[0].message)
  if (id === null) return talentRepository.create(parsed.data)
  await talentRepository.update(id, parsed.data)
  return id
}

export const save = createAction(_save)

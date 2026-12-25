'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { talent } from './model'
import type { TalentActions, TalentState } from './types'

export const useAdminTalent = create<TalentState, TalentActions>(talent, { actions: [manageActions] })

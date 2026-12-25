'use client'

export * from './types'

import { create } from '@comwit/state'
import { pageActions } from './actions/page'
import { talent } from './model'
import type { TalentActions, TalentState } from './types'

export const useTalent = create<TalentState, TalentActions>(talent, { actions: [pageActions] })

'use client'

export * from './types'

import { create } from '@comwit/state'
import { pickActions } from './actions/pick'
import { sheet } from './model'
import type { SheetActions, SheetState } from './types'

/** 동그라미 친 후보와 추리는 조건. 어느 화면에서나 같다. */
export const useSheet = create<SheetState, SheetActions>(sheet, { actions: [pickActions] })

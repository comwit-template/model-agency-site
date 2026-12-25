import { model } from '@comwit/state'
import type { SheetState } from './types'

export const sheet = model<SheetState>({ picks: [], ready: false, height: null, field: null })

import { resolveActions } from '@/lib/utils'

export * from './types'

import { find } from './actions/find'
import { findAll } from './actions/find-all'

export const talent = resolveActions({ find, findAll })

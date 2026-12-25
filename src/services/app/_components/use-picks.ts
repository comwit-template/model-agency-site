'use client'

import { useHydrated } from '@/lib/use-hydrated'
import { useSheet, type Pick } from '@/services/app/state/sheet'

const NONE: Pick[] = []

/** 동그라미 친 후보. 후보는 이 브라우저에만 있어서 서버가 그린 화면과 맞춘 다음에 보여 준다. */
export function usePicks() {
  const hydrated = useHydrated()
  const sheet = useSheet((state) => ({
    picks: state.picks,
    ready: state.ready,
    actions: state.actions,
  }))
  return {
    picks: hydrated ? sheet.picks : NONE,
    ready: hydrated && sheet.ready,
    actions: sheet.actions,
  }
}

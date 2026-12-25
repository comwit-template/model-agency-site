'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** 서버가 그린 첫 화면과 맞춘 다음에만 true. 이 브라우저에만 있는 것을 그 전에 그리면 화면이 어긋난다. */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

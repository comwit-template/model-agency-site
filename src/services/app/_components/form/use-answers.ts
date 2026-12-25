'use client'

import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { ZodSafeParseResult } from 'zod'

/** 답과 칸마다의 오류. 잘못 적은 첫 칸으로 옮겨 준다. */
export function useAnswers<T extends Record<string, unknown>>(empty: T) {
  const [answers, setAnswers] = useState(empty)
  const [errors, setErrors] = useState<Record<string, string | undefined>>({})
  const form = useRef<HTMLFormElement>(null)

  /** 답을 바꾸면 그 칸의 오류를 지운다. */
  function answer<K extends keyof T & string>(name: K, value: T[K]) {
    setAnswers((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  /** 다 맞게 적었으면 보낼 값을, 아니면 null 을 돌려준다. */
  function check<R>(result: ZodSafeParseResult<R>): R | null {
    const next: typeof errors = {}
    // 묶음 안의 칸은 guardian.name 처럼 적는다.
    for (const { path, message } of result.error?.issues ?? []) {
      const name = path.filter((part) => typeof part === 'string').join('.')
      next[name] ??= message
    }
    flushSync(() => setErrors(next))
    if (result.success) return result.data
    const wrong = form.current?.querySelector('[data-wrong]')
    wrong?.scrollIntoView({ block: 'center' })
    wrong?.querySelector<HTMLElement>('input, textarea, button')?.focus({ preventScroll: true })
    return null
  }

  return { answers, errors, form, answer, check }
}

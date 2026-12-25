'use client'

import { Button } from '@/lib/components/ui/button'
import { sampleSite } from '@/lib/site-mode'
import { useInquiry } from '@/services/app/state/inquiry'
import styles from './form.module.css'

export function SendBar({ children }: { children: string }) {
  const inquiry = useInquiry((state) => ({ isSending: state.isSending, error: state.error }))
  return (
    <div className={styles.send}>
      {inquiry.error ? (
        <p role="alert" className={styles.error}>
          {inquiry.error}
        </p>
      ) : null}
      <Button
        type="submit"
        variant="plain"
        size="none"
        disabled={inquiry.isSending}
        className={styles.submit}
      >
        {inquiry.isSending ? '보내는 중…' : children}
      </Button>
      {sampleSite ? (
        <p className={styles.quiet}>
          견본 사이트예요. 적은 내용은 이 브라우저에만 남고 실제로 접수되지 않아요.
        </p>
      ) : null}
    </div>
  )
}

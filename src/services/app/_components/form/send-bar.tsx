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
        {sampleSite ? '입력 내용 확인' : inquiry.isSending ? '보내는 중…' : children}
      </Button>
      {sampleSite ? (
        <p className={styles.quiet}>
          입력 내용은 이 브라우저에만 남습니다. 에이전시로 전송되지 않으며 실제 접수는 없습니다.
        </p>
      ) : null}
    </div>
  )
}

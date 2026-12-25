/** 필름 한 칸과 색연필 동그라미. 탭 아이콘도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path fill="#0b0b0b" d="M0 0h32v32H0z" />
      <path
        fill="none"
        stroke="#d8261c"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M10.4 8.2C14.6 4.6 22.4 5.4 25.2 10.8 28 16.4 24.6 24.6 17.6 25.8 10.8 27 5.4 21.8 6.2 15.4 7 9.4 12.6 6 18.2 7 22 7.7 24.6 10.4 25 14"
      />
    </svg>
  )
}

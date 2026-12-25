'use client'

import { cn } from '@/lib/utils'
import styles from './wax-ring.module.css'

const TAU = Math.PI * 2
/** 같은 칸에는 언제나 같은 모양이 나온다. */
function randomFrom(seed: string) {
  let hash = 2166136261
  for (const letter of seed) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619)
  return () => {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822507)
    hash = Math.imul(hash ^ (hash >>> 13), 3266489909)
    return ((hash ^= hash >>> 16) >>> 0) / 4294967296
  }
}

/** 손으로 한 바퀴 반쯤 돌린 선. 시작과 끝이 딱 맞지 않는다. */
function ringPath(seed: string, width: number, height: number) {
  const random = randomFrom(seed)
  const start = -0.7 * Math.PI + (random() - 0.5) * 0.7
  const turns = 1.32 + random() * 0.2
  const tilt = (random() - 0.5) * 0.16
  const [a, b, c] = [random() * TAU, random() * TAU, random() * TAU]
  const steps = 30
  const points = Array.from({ length: steps + 1 }, (_, index) => {
    const t = index / steps
    const angle = start + t * turns * TAU
    // 두 번째 바퀴는 조금 안쪽으로 들어온다.
    const wobble = 1 + 0.028 * Math.sin(angle * 2 + a) + 0.018 * Math.sin(angle * 3 + b)
    const radius = wobble * (1.02 - 0.075 * t + 0.03 * Math.sin(t * TAU + c))
    const x = Math.cos(angle) * radius * width * 0.5
    const y = Math.sin(angle) * radius * height * 0.5
    return [
      width / 2 + x * Math.cos(tilt) - y * Math.sin(tilt),
      height / 2 + x * Math.sin(tilt) + y * Math.cos(tilt),
    ]
  })
  const at = (index: number) => points[Math.max(0, Math.min(steps, index))]
  const text = (value: number) => value.toFixed(1)
  let path = `M${at(0).map(text).join(' ')}`
  for (let i = 0; i < steps; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const near = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const far = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    path += `C${[...near, ...far, ...p2].map(text).join(' ')}`
  }
  return path
}

const SHAPES = { frame: [300, 200], portrait: [300, 375], dot: [60, 40] } as const

/** 빨간 색연필 동그라미. 부모를 꽉 채우고 조금 넘친다. */
export function WaxRing({
  seed,
  shape = 'frame',
  still = false,
  className,
}: {
  seed: string
  shape?: keyof typeof SHAPES
  /** 이미 그려져 있던 동그라미는 다시 그리지 않는다. */
  still?: boolean
  className?: string
}) {
  const [width, height] = SHAPES[shape]
  const path = ringPath(seed, width, height)
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      data-shape={shape}
      data-still={still || undefined}
      className={cn(styles.ring, className)}
    >
      <path d={path} pathLength={1} />
    </svg>
  )
}

/** 왁스가 종이에 덜 묻은 자리. 화면에 한 번만 둔다. */
export function WaxTexture() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="wax" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="3" seed="4" result="grain" />
        <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.2" result="rough" />
        <feColorMatrix
          in="grain"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.2"
          result="gaps"
        />
        <feComposite in="rough" in2="gaps" operator="in" />
      </filter>
    </svg>
  )
}

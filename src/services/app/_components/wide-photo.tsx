'use client'

import type { ImageAsset } from '@/lib/image'

const set = ({ thumb, url, width, height }: ImageAsset) =>
  thumb
    ? `${thumb} ${Math.round(width * Math.min(1, 720 / Math.max(width, height)))}w, ${url} ${width}w`
    : `${url} ${width}w`

/** 넓은 자리의 사진. 휴대폰에서는 같은 장면을 세로로 다시 만든 사진을 쓴다. 자르지 않는다. */
export function WidePhoto({
  image,
  tall,
  alt,
  sizes = '100vw',
  eager = false,
  className,
}: {
  image: ImageAsset
  tall: ImageAsset | null
  alt: string
  sizes?: string
  eager?: boolean
  className?: string
}) {
  const phone = tall ?? image
  return (
    <picture className={className}>
      <source
        media="(max-width: 800px)"
        srcSet={set(phone)}
        sizes="100vw"
        width={phone.width}
        height={phone.height}
      />
      <img
        src={image.url}
        srcSet={set(image)}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={eager ? undefined : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
      />
    </picture>
  )
}

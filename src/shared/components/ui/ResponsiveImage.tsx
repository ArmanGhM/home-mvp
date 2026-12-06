import { useState } from 'react'
import type { ImageSource } from '@/shared/types'

interface ResponsiveImageProps {
  image: ImageSource
  alt: string
  /** Rendered width hint for the browser, e.g. `(min-width: 1024px) 25vw, 100vw`. */
  sizes?: string
  /** Fallback intrinsic size when the image has none (plain URLs). Always set, so there is no layout shift. */
  width: number
  height: number
  className?: string
  loading?: 'lazy' | 'eager'
  /** `high` for the LCP image only. */
  fetchPriority?: 'high' | 'low' | 'auto'
  onError?: () => void
}

/** <picture> with AVIF/WebP sources when the build produced them; always with width/height and no-referrer policy. */
export function ResponsiveImage({
  image,
  alt,
  sizes,
  width,
  height,
  className,
  loading = 'lazy',
  fetchPriority,
  onError,
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false)
  if (failed) return null

  const img = (
    <img
      src={image.src}
      alt={alt}
      width={image.width ?? width}
      height={image.height ?? height}
      sizes={sizes}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        setFailed(true)
        onError?.()
      }}
      className={className}
    />
  )
  if (!image.sources?.length) return img
  return (
    <picture className="contents">
      {image.sources.map((source) => (
        <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={sizes} />
      ))}
      {img}
    </picture>
  )
}

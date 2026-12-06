import { ResponsiveImage } from '@/shared/components/ui/ResponsiveImage'
import type { CoverVariant, ImageSource } from '@/shared/types'
import { CoverArt } from './CoverArt'

interface CoverImageProps {
  src?: ImageSource
  variant: CoverVariant
  sizes?: string
  className?: string
}

/** Real image when available, generated cover art otherwise. Decorative: cards carry the title as text. */
export function CoverImage({ src, variant, sizes, className }: CoverImageProps) {
  if (src) return <ResponsiveImage image={src} alt="" width={1200} height={750} sizes={sizes} className={className} />
  return <CoverArt variant={variant} className={className} />
}

import { ResponsiveImage } from '@/shared/components/ui/ResponsiveImage'
import type { Member } from '@/shared/types'
import { resolveImage } from '@/shared/utils/assets'
import { cn } from '@/shared/utils/cn'
import { PortraitArt } from './PortraitArt'

interface MemberPhotoProps {
  member: Member
  accent?: string
  className?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  sizes?: string
  /** Hero use: placeholder has no backdrop and real photos fade into the page instead of showing a rectangle. */
  blend?: boolean
}

/**
 * Photo resolution order: `member.image`, then `src/assets/team/<id>.*` (built to AVIF/WebP
 * at several widths), then a generated portrait. Layout never changes between the three.
 */
export function MemberPhoto({ member, accent, className, loading = 'lazy', fetchPriority, sizes, blend = false }: MemberPhotoProps) {
  const image = member.image ? { src: member.image } : resolveImage('team', member.id)
  if (image) {
    return (
      <ResponsiveImage
        image={image}
        alt={member.name}
        width={800}
        height={1000}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        className={cn(className, blend && 'photo-blend')}
      />
    )
  }
  return <PortraitArt variant={member.portrait} cutout={blend} accent={accent} className={className} />
}

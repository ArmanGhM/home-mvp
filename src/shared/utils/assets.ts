import type { ImageSource } from '@/shared/types'

type AssetFolder = 'team' | 'projects' | 'articles'

interface Picture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

const MIME: Record<string, string> = { avif: 'image/avif', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }

/**
 * vite-imagetools turns every file dropped in these folders into AVIF + WebP +
 * JPEG at three widths, with intrinsic size, at build time.
 */
const pictures = import.meta.glob<Picture>('/src/assets/{team,projects,articles}/*.{avif,webp,png,jpg,jpeg}', {
  eager: true,
  query: { w: '480;960;1440', format: 'avif;webp;jpg', as: 'picture' },
  import: 'default',
})

/** Looks for `src/assets/<folder>/<id>.<ext>`; returns undefined when no photo exists yet. */
export function resolveImage(folder: AssetFolder, id: string): ImageSource | undefined {
  const prefix = `/src/assets/${folder}/${id}.`
  const key = Object.keys(pictures).find((path) => path.startsWith(prefix))
  const picture = key ? pictures[key] : undefined
  if (!picture) return undefined
  return {
    src: picture.img.src,
    width: picture.img.w,
    height: picture.img.h,
    sources: Object.entries(picture.sources).map(([format, srcSet]) => ({ type: MIME[format] ?? `image/${format}`, srcSet })),
  }
}

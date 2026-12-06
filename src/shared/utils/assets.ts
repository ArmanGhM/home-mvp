import type { ImageSource } from '@/shared/types'

type AssetFolder = 'team' | 'projects' | 'articles'

interface Picture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

const MIME: Record<string, string> = { avif: 'image/avif', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }

/**
 * vite-imagetools turns asset images into AVIF + WebP + JPEG at three widths,
 * with intrinsic size, at build time.
 */
const pictures = import.meta.glob<Picture>('/src/assets/{team,projects,articles,images}/*.{avif,webp,png,jpg,jpeg}', {
  eager: true,
  query: { w: '480;960;1440', format: 'avif;webp;jpg', as: 'picture' },
  import: 'default',
})

const GENERATED_IMAGE_PREFIX: Partial<Record<AssetFolder, Record<string, string>>> = {
  projects: {
    techsphere: '/src/assets/images/project_techsphere_',
    devconnect: '/src/assets/images/project_devconnect_',
    taskflow: '/src/assets/images/project_taskflow_',
    'ai-studio': '/src/assets/images/project_aistudio_',
  },
  articles: {
    'building-scalable-react-apps': '/src/assets/images/article_engineering_',
    'one-design-system-four-people': '/src/assets/images/article_design_system_',
  },
}

/** Looks for `src/assets/<folder>/<id>.<ext>` or mapped generated studio asset; returns undefined when none exists. */
export function resolveImage(folder: AssetFolder, id: string): ImageSource | undefined {
  const directPrefix = `/src/assets/${folder}/${id}.`
  const mappedPrefix = GENERATED_IMAGE_PREFIX[folder]?.[id]
  const key = Object.keys(pictures).find(
    (path) => path.startsWith(directPrefix) || (mappedPrefix ? path.startsWith(mappedPrefix) : false),
  )
  const picture = key ? pictures[key] : undefined
  if (!picture) return undefined
  return {
    src: picture.img.src,
    width: picture.img.w,
    height: picture.img.h,
    sources: Object.entries(picture.sources).map(([format, srcSet]) => ({ type: MIME[format] ?? `image/${format}`, srcSet })),
  }
}

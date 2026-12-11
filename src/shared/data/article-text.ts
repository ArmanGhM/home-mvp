import type { Article } from '../types/content'

export function articleText(article: Article, english: boolean) {
  return english && article.english ? { ...article, ...article.english } : article
}

export function articleReadingMinutes(article: Article, english: boolean): number {
  const text = articleText(article, english)
  const words = [
    ...text.paragraphs,
    ...(text.sections ?? []).flatMap((section) => section.paragraphs),
  ]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

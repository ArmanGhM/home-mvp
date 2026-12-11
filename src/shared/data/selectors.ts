import { members } from './members'
import { projects } from './projects'
import { articles } from './articles'
import type { Article, Member, Project } from '../types/content'

export const findMember = (slug: string | undefined) =>
  members.find((member) => member.slug === slug)
export const findProject = (id: string | undefined) => projects.find((project) => project.id === id)
export const findArticle = (slug: string | undefined) =>
  articles.find((article) => article.slug === slug)
export const projectsForMember = (id: string) =>
  projects.filter((project) => project.memberIds.includes(id))
export const articlesForMember = (id: string) =>
  articles.filter((article) => article.authorId === id)

export function relatedProjects(current: Project, limit = 3): readonly Project[] {
  if (!projects.some((project) => project.id === current.id)) return []
  const currentTags = new Set(current.tags.map((tag) => tag.trim().toLowerCase()))
  const currentMembers = new Set(current.memberIds)

  return projects
    .filter((project) => project.id !== current.id)
    .map((project, index) => {
      const sharedTags = project.tags.filter((tag) =>
        currentTags.has(tag.trim().toLowerCase()),
      ).length
      const sharedMembers = project.memberIds.filter((id) => currentMembers.has(id)).length
      return { project, score: sharedTags * 2 + sharedMembers, index }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((item) => item.project)
}

export function suggestedArticles(current: Article) {
  const others = articles.filter((article) => article.slug !== current.slug)
  const related = others.filter(
    (article) =>
      article.tags.some((tag) => current.tags.includes(tag)) ||
      article.authorId === current.authorId,
  )
  return related.length > 0 ? related : others
}

export function adjacentArticles(current: Article): {
  previous: Article | undefined
  next: Article | undefined
} {
  const idx = articles.findIndex((article) => article.slug === current.slug)
  if (idx === -1) return { previous: undefined, next: undefined }
  return {
    previous: idx > 0 ? articles[idx - 1] : undefined,
    next: idx < articles.length - 1 ? articles[idx + 1] : undefined,
  }
}

export function adjacentMembers(current: Member): {
  previous: Member | undefined
  next: Member | undefined
} {
  const idx = members.findIndex((member) => member.slug === current.slug)
  if (idx === -1) return { previous: undefined, next: undefined }
  return {
    previous: idx > 0 ? members[idx - 1] : undefined,
    next: idx < members.length - 1 ? members[idx + 1] : undefined,
  }
}

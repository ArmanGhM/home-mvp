import { englishProjects } from '../../shared/data/project-text'
import type { Project } from '../../shared/types/content'

export function searchProjects<T extends Pick<Project, 'title' | 'summary'> & { id?: string }>(
  projects: readonly T[],
  query: string,
): readonly T[] {
  if (query) {
    const formatted_query = query.toLowerCase().trim()
    if (!formatted_query) return projects
    projects = projects.filter((project) => {
      const en = project.id ? englishProjects[project.id] : undefined
      return (
        project.title.toLowerCase().includes(formatted_query) ||
        project.summary.toLowerCase().includes(formatted_query) ||
        (en?.title.toLowerCase().includes(formatted_query) ?? false) ||
        (en?.summary.toLowerCase().includes(formatted_query) ?? false)
      )
    })
  }
  return projects
}

export function filterProjectsByMember<T extends Pick<Project, 'memberIds'>>(
  projects: readonly T[],
  memberId: string,
): readonly T[] {
  if (memberId) {
    projects = projects.filter((project) => {
      return project.memberIds.includes(memberId)
    })
  }
  return projects
}

export function filterProjectsByTags<T extends Pick<Project, 'tags'>>(
  projects: readonly T[],
  tags: string[],
): readonly T[] {
  if (tags.length > 0) {
    const formatted_tags = tags.map((tag) => tag.toLowerCase().trim())
    projects = projects.filter((project) => {
      const projectTags = project.tags.map((tag) => tag.toLowerCase().trim())
      return formatted_tags.some((tag) => projectTags.includes(tag))
    })
  }
  return projects
}

export function filterProjects<T extends Pick<Project, 'tags' | 'memberIds'>>(
  projects: readonly T[],
  memberId: string,
  tags: string[],
): readonly T[] {
  return filterProjectsByTags(filterProjectsByMember(projects, memberId), tags)
}

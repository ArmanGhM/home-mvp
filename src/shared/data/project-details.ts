import type { Project } from '../types/content'
import { buildFallbackDossier, type ProjectDossier } from './project-dossier-types'
import { extraWebAndInteractiveDossiers } from './project-details-systems'
import { webProjectDossiers } from './project-details-web'

export type { BilingualText, ProjectDossier, ProjectFeatureItem } from './project-dossier-types'

export const projectDossiers: Readonly<Record<string, ProjectDossier>> = {
  ...webProjectDossiers,
  ...extraWebAndInteractiveDossiers,
}

export function getProjectDossier(project: Project): ProjectDossier {
  return projectDossiers[project.id] ?? buildFallbackDossier(project)
}

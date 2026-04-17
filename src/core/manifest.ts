import type { ReproProject } from '../types/project.js'

export interface ProjectIntakeInput {
  id: string
  label: string
  repoUrl?: string
  paperUrl?: string
  articleUrl?: string
  family?: ReproProject['family']
  intendedOutcome?: ReproProject['intendedOutcome']
  successCriteria?: string[]
  notes?: string[]
}

export function normalizeProjectIntake(input: ProjectIntakeInput): ReproProject {
  return {
    id: input.id,
    label: input.label,
    family: input.family ?? 'vision-other',
    source: {
      repoUrl: input.repoUrl,
      paperUrl: input.paperUrl,
      articleUrl: input.articleUrl,
      referenceNotes: [],
    },
    requirements: {
      datasets: [],
      checkpoints: [],
      frameworks: [],
    },
    defaultShellTarget: 'wsl',
    intendedOutcome: input.intendedOutcome ?? 'smoke_test',
    successCriteria: input.successCriteria ?? [],
    notes: input.notes ?? [],
  }
}

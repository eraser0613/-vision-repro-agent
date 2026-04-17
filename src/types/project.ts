export type ProjectFamily = '3dgs' | 'vggt' | 'vision-other'
export type ExecutionShellTarget = 'wsl' | 'docker' | 'windows'
export type ReproOutcome = 'smoke_test' | 'demo_run' | 'partial_repro' | 'deep_repro'

export interface ProjectSource {
  repoUrl?: string
  paperUrl?: string
  articleUrl?: string
  referenceNotes?: string[]
}

export interface ProjectRequirements {
  datasets: string[]
  checkpoints: string[]
  frameworks: string[]
  python?: string
  cuda?: string
}

export interface ReproProject {
  id: string
  label: string
  family: ProjectFamily
  source: ProjectSource
  requirements: ProjectRequirements
  defaultShellTarget: ExecutionShellTarget
  intendedOutcome: ReproOutcome
  successCriteria: string[]
  notes: string[]
}

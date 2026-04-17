export type RunPhase =
  | 'intake'
  | 'environment'
  | 'dependency-setup'
  | 'dataset-setup'
  | 'build'
  | 'train'
  | 'evaluate'
  | 'verify'
  | 'summarize'
  | 'blocked'
  | 'complete'

export type RunStatus =
  | 'pending'
  | 'in_progress'
  | 'blocked'
  | 'partial'
  | 'succeeded'
  | 'failed'
  | 'abandoned'

export interface RunArtifact {
  kind: string
  path: string
  notes?: string
}

export interface ReproRun {
  id: string
  projectId: string
  phase: RunPhase
  status: RunStatus
  shellTarget: 'wsl' | 'docker' | 'windows'
  startedAt: string
  updatedAt: string
  summary?: string
  blockers: string[]
  artifacts: RunArtifact[]
}

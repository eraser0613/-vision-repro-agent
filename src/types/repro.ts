import type { ReproProject } from './project.js'
import type { ReproRun, RunPhase, RunStatus } from './run.js'

export interface EnvironmentProfile {
  defaultShellTarget: 'wsl' | 'docker' | 'windows'
  windowsWorkspaceRoot: string
  wslWorkspaceRoot: string
  wslDistribution?: string | null
  gpu?: string | null
  cudaVersion?: string | null
  pythonVersion?: string | null
  condaAvailable?: boolean | null
  mambaAvailable?: boolean | null
  dockerAvailable?: boolean | null
  capturedAt?: string | null
  notes: string[]
}

export interface ActiveRunState {
  projectId: string | null
  runId: string | null
  phase: RunPhase
  status: RunStatus
  shellTarget: 'wsl' | 'docker' | 'windows'
  workspaceWindowsPath: string
  workspaceWslPath: string
  updatedAt: string | null
  notes: string[]
}

export interface ProjectRegistry {
  version: number
  projects: ReproProject[]
}

export interface ReproPaths {
  workspaceRoot: string
  claudeRoot: string
  reproRoot: string
  projectsRoot: string
  runsRoot: string
  cacheRoot: string
}

export interface ReproSnapshot {
  registry: ProjectRegistry
  activeRun: ActiveRunState
  environment: EnvironmentProfile
  project?: ReproProject
  run?: ReproRun
}

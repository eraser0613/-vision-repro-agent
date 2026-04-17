import type { ActiveRunState, EnvironmentProfile } from '../types/repro.js'

export const DEFAULT_WINDOWS_WORKSPACE_ROOT = 'E:\\xiangmu\\vision-repro-agent'
export const DEFAULT_WSL_WORKSPACE_ROOT = '/mnt/e/xiangmu/vision-repro-agent'
export const DEFAULT_SHELL_TARGET = 'wsl' as const

export const DEFAULT_ACTIVE_RUN_STATE: ActiveRunState = {
  projectId: null,
  runId: null,
  phase: 'intake',
  status: 'pending',
  shellTarget: DEFAULT_SHELL_TARGET,
  workspaceWindowsPath: DEFAULT_WINDOWS_WORKSPACE_ROOT,
  workspaceWslPath: DEFAULT_WSL_WORKSPACE_ROOT,
  updatedAt: null,
  notes: [],
}

export const DEFAULT_ENVIRONMENT_PROFILE: EnvironmentProfile = {
  defaultShellTarget: DEFAULT_SHELL_TARGET,
  windowsWorkspaceRoot: DEFAULT_WINDOWS_WORKSPACE_ROOT,
  wslWorkspaceRoot: DEFAULT_WSL_WORKSPACE_ROOT,
  wslDistribution: null,
  gpu: null,
  cudaVersion: null,
  pythonVersion: null,
  condaAvailable: null,
  mambaAvailable: null,
  dockerAvailable: null,
  capturedAt: null,
  notes: [],
}

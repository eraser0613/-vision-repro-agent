import type { ExecutionShellTarget } from '../types/project.js'
import type { RunPhase, RunStatus } from '../types/run.js'

export const SHELL_TARGETS: ExecutionShellTarget[] = ['wsl', 'docker', 'windows']

export const RUN_PHASES: RunPhase[] = [
  'intake',
  'environment',
  'dependency-setup',
  'dataset-setup',
  'build',
  'train',
  'evaluate',
  'verify',
  'summarize',
  'blocked',
  'complete',
]

export const RUN_STATUSES: RunStatus[] = [
  'pending',
  'in_progress',
  'blocked',
  'partial',
  'succeeded',
  'failed',
  'abandoned',
]

import type { EnvironmentProfile } from '../types/repro.js'
import { DEFAULT_ENVIRONMENT_PROFILE } from '../config/defaults.js'
import { toWslPath } from './paths.js'

export interface ShellExecutionContext {
  target: EnvironmentProfile['defaultShellTarget']
  workingDirectory: string
}

export function createDefaultEnvironmentProfile(overrides: Partial<EnvironmentProfile> = {}): EnvironmentProfile {
  return {
    ...DEFAULT_ENVIRONMENT_PROFILE,
    ...overrides,
    notes: overrides.notes ?? [...DEFAULT_ENVIRONMENT_PROFILE.notes],
  }
}

export function getPreferredExecutionContext(environment: EnvironmentProfile): ShellExecutionContext {
  if (environment.defaultShellTarget === 'wsl') {
    return {
      target: 'wsl',
      workingDirectory: toWslPath(environment.windowsWorkspaceRoot),
    }
  }

  return {
    target: environment.defaultShellTarget,
    workingDirectory:
      environment.defaultShellTarget === 'windows'
        ? environment.windowsWorkspaceRoot
        : environment.wslWorkspaceRoot,
  }
}

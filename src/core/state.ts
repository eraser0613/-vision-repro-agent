import path from 'node:path'
import { DEFAULT_ACTIVE_RUN_STATE, DEFAULT_ENVIRONMENT_PROFILE } from '../config/defaults.js'
import type { ActiveRunState, EnvironmentProfile, ProjectRegistry } from '../types/repro.js'
import { getReproPaths } from './paths.js'

export interface ReproStateFileMap {
  registryFile: string
  activeRunFile: string
  environmentFile: string
  statusFile: string
  decisionsFile: string
}

export function getStateFiles(workspaceRoot?: string): ReproStateFileMap {
  const reproPaths = getReproPaths(workspaceRoot)

  return {
    registryFile: path.join(reproPaths.reproRoot, 'registry.json'),
    activeRunFile: path.join(reproPaths.reproRoot, 'active-run.json'),
    environmentFile: path.join(reproPaths.reproRoot, 'environment.json'),
    statusFile: path.join(reproPaths.reproRoot, 'status.md'),
    decisionsFile: path.join(reproPaths.reproRoot, 'decisions.md'),
  }
}

export function createEmptyRegistry(): ProjectRegistry {
  return {
    version: 1,
    projects: [],
  }
}

export function createDefaultActiveRunState(): ActiveRunState {
  return {
    ...DEFAULT_ACTIVE_RUN_STATE,
    notes: [...DEFAULT_ACTIVE_RUN_STATE.notes],
  }
}

export function createDefaultEnvironmentState(): EnvironmentProfile {
  return {
    ...DEFAULT_ENVIRONMENT_PROFILE,
    notes: [...DEFAULT_ENVIRONMENT_PROFILE.notes],
  }
}

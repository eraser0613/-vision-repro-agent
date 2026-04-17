import path from 'node:path'
import { DEFAULT_WINDOWS_WORKSPACE_ROOT } from '../config/defaults.js'
import type { ReproPaths } from '../types/repro.js'

export function toWslPath(windowsPath: string): string {
  const normalized = windowsPath.replace(/\\/g, '/')
  const driveMatch = normalized.match(/^([A-Za-z]):\/(.*)$/)

  if (!driveMatch) {
    return normalized
  }

  const [, driveLetter, remainder] = driveMatch
  return `/mnt/${driveLetter.toLowerCase()}/${remainder}`
}

export function toWindowsPath(wslPath: string): string {
  const normalized = wslPath.replace(/\\/g, '/')
  const mountMatch = normalized.match(/^\/mnt\/([A-Za-z])\/(.*)$/)

  if (!mountMatch) {
    return normalized
  }

  const [, driveLetter, remainder] = mountMatch
  return `${driveLetter.toUpperCase()}:\\${remainder.replace(/\//g, '\\')}`
}

export function getReproPaths(workspaceRoot: string = DEFAULT_WINDOWS_WORKSPACE_ROOT): ReproPaths {
  const claudeRoot = path.join(workspaceRoot, '.claude')
  const reproRoot = path.join(claudeRoot, 'repro')

  return {
    workspaceRoot,
    claudeRoot,
    reproRoot,
    projectsRoot: path.join(reproRoot, 'projects'),
    runsRoot: path.join(reproRoot, 'runs'),
    cacheRoot: path.join(reproRoot, 'cache'),
  }
}

export function getProjectRoot(projectId: string, workspaceRoot?: string): string {
  return path.join(getReproPaths(workspaceRoot).projectsRoot, projectId)
}

export function getRunRoot(runId: string, workspaceRoot?: string): string {
  return path.join(getReproPaths(workspaceRoot).runsRoot, runId)
}

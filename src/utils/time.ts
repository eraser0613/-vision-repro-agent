export function nowIso(): string {
  return new Date().toISOString()
}

export function createRunId(projectId: string, suffix = 'r01'): string {
  return `${nowIso().slice(0, 10)}-${projectId}-${suffix}`
}

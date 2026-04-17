---
name: run-auditor
description: Inspect an in-progress reproduction run and determine whether it is healthy, blocked, drifting, partial, or complete.
---

# Run Auditor Skill

Use this skill when a tracked run needs a health check or recovery plan.

Checklist:
1. Read `.claude/repro/active-run.json`, `.claude/repro/status.md`, `.claude/repro/decisions.md`, and the active run files.
2. Identify the last confirmed milestone and the latest failure or blocker.
3. Distinguish between missing evidence, true failure, and incomplete bookkeeping.
4. Recommend the smallest next action that reduces uncertainty.
5. Call out any durable decision or project-level change that should outlive the current run.

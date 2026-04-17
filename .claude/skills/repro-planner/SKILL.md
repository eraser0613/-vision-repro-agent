---
name: repro-planner
description: Build a staged local reproduction plan for a vision repository using current environment facts, target requirements, and active run state.
---

# Repro Planner Skill

Use this skill when a target repository or paper needs to be converted into a concrete local execution plan.

Checklist:
1. Read `.claude/repro/active-run.json`, `.claude/repro/environment.json`, `.claude/repro/status.md`, and the active project manifest.
2. Separate the work into environment, dependency setup, data setup, build, execution, verification, and summary phases.
3. Prefer WSL unless the repo clearly requires Docker or another environment.
4. Highlight blockers, unknowns, and expensive steps before proposing full runs.
5. Favor small reversible validation steps before long training or rendering jobs.
6. Identify which state files should change after the next successful milestone.

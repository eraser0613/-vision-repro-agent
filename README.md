# vision-repro-agent

A Claude Code-centric workflow pack for reproducing 3DGS, VGGT, and related vision repositories on local GPU machines.

## What this repo contains

- `CLAUDE.md` for repo-specific Claude Code guidance
- `.claude/commands/` for repeatable reproduction entrypoints
- `.claude/skills/` for deeper workflow playbooks
- `.claude/repro/` for repo-local run state and reproducibility notes
- `src/` for a minimal TypeScript scaffold that models paths, environment state, and manifests

## Default execution model

- Default execution target: **WSL + GPU**
- Windows paths remain the canonical storage paths
- WSL paths are derived for execution only

## Intended workflow

1. Open this repository in Claude Code.
2. Use `/intake` to capture the upstream repo, paper, and success criteria.
3. Use `/plan-repro` to generate a phased local reproduction plan.
4. Use `/start-run` to initialize the active run.
5. Use `/resume-run` while iterating on setup, training, evaluation, or debugging.
6. Use `/verify-run`, `/capture-results`, and `/summarize-repro` to finish the run cleanly.

## Scope of v1

This repository is intentionally small. The first version focuses on:

- a stable Claude Code workflow pack
- durable local repro state
- a lightweight TypeScript model layer

It does not yet include a standalone CLI, background orchestration service, or GPU scheduler.

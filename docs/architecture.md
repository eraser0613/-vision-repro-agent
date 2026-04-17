# Architecture

## Overview

`vision-repro-agent` is a Claude Code-centric repository for tracking and executing local reproduction work for 3DGS, VGGT, and related vision repositories.

The project is intentionally split into two layers:

1. **Claude workflow layer**
   - `CLAUDE.md`
   - `.claude/commands/`
   - `.claude/skills/`
   - `.claude/repro/`

2. **Minimal TypeScript layer**
   - `src/config/`
   - `src/core/`
   - `src/types/`
   - `src/utils/`

## Design priorities

- WSL-first local GPU execution
- durable repro state across Claude sessions
- clear separation of project-level truth and run-level truth
- small, typed building blocks instead of a full automation platform

## State model

- `registry.json` indexes tracked target projects.
- `active-run.json` is the single resume anchor.
- `environment.json` captures machine facts and default execution assumptions.
- `projects/<project-id>/` stores durable project metadata.
- `runs/<run-id>/` stores execution-attempt metadata.

## Execution model

Claude Code uses command entrypoints for repeatable workflow actions and skills for deeper playbooks. The TypeScript layer exists to stabilize data contracts and path logic rather than to execute the entire workflow on its own.

# State Model

## Core concepts

### Project
A durable reproduction target.

Examples:
- an official 3DGS repository
- a VGGT implementation
- a paper-linked fork with custom setup notes

Project-level data belongs under `.claude/repro/projects/<project-id>/`.

### Run
A single tracked attempt to reproduce a project.

Run-level data belongs under `.claude/repro/runs/<run-id>/`.

## Shared state files

### `registry.json`
Tracks all known projects.

### `active-run.json`
Points to the current project/run pair and current phase.

### `environment.json`
Stores environment assumptions such as WSL preference, workspace paths, CUDA, Python, and GPU notes.

### `status.md`
Human-readable rolling summary of the current state.

### `decisions.md`
Durable decisions and workarounds that should survive across sessions.

## Recommended run phases

- intake
- environment
- dependency-setup
- dataset-setup
- build
- train
- evaluate
- verify
- summarize
- blocked
- complete

## Recommended statuses

- pending
- in_progress
- blocked
- partial
- succeeded
- failed
- abandoned

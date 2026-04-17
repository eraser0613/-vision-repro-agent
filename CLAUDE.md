# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

- This repo is a Claude Code-first workflow pack for reproducing 3DGS, VGGT, and related vision model repositories.
- The main output is a reliable local reproduction record, not a large automation framework.

## Default environment

- Prefer **WSL** for execution.
- Treat `E:\xiangmu\vision-repro-agent` as the canonical storage path.
- Derive WSL paths only when a command must run inside Linux.
- Only fall back to Docker or Windows-native flows when the target repo or hardware setup requires it.

## Session startup

Before continuing an existing effort, read these files in order:

1. `E:\xiangmu\vision-repro-agent\.claude\repro\active-run.json`
2. `E:\xiangmu\vision-repro-agent\.claude\repro\status.md`
3. `E:\xiangmu\vision-repro-agent\.claude\repro\environment.json`
4. The active project's manifest under `E:\xiangmu\vision-repro-agent\.claude\repro\projects\<project-id>\manifest.json` if one exists

## Working rules

- Keep **project-level facts** separate from **run-level facts**.
- Update repro state before or immediately after meaningful workflow transitions.
- Record reproducibility evidence such as repo commit, environment details, dataset assumptions, commands, metrics, and output paths.
- Prefer small reversible validation steps before expensive runs.
- Do not hardcode machine-specific paths outside `.claude/repro/` state and documented defaults.

## Repository layout

- `.claude/commands/` contains short workflow entrypoints.
- `.claude/skills/` contains deeper reusable playbooks.
- `.claude/repro/` is the repo-local memory layer.
- `src/` is a minimal TypeScript scaffold for paths, manifests, environment state, and future glue code.

## TypeScript boundaries

- Keep v1 library-shaped.
- Avoid building a CLI, scheduler, or long-running orchestrator in this repo yet.
- Favor small typed utilities for path conversion, environment modeling, and manifest/state contracts.

---
name: env-sanity
description: Check whether the local WSL/GPU execution environment is credible for the active vision reproduction target before expensive work begins.
---

# Environment Sanity Skill

Use this skill before dependency installation, data preparation, or GPU-heavy execution.

Checklist:
1. Read `.claude/repro/environment.json`, `.claude/repro/active-run.json`, and the active project manifest.
2. Confirm the shell target, GPU visibility, CUDA expectations, Python strategy, and dataset/output path assumptions.
3. Separate required checks from nice-to-have checks.
4. Identify mismatches that should block execution.
5. Summarize what is safe to do now and what still needs confirmation.

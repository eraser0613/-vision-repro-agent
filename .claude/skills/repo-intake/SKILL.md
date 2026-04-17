---
name: repo-intake
description: Normalize an upstream vision repository or paper into a reproducible local target with explicit assumptions and success criteria.
---

# Repo Intake Skill

Use this skill when a new upstream repository, paper, or article needs to become a tracked reproduction target.

Checklist:
1. Read `.claude/repro/registry.json`, `.claude/repro/active-run.json`, and `.claude/repro/environment.json`.
2. Identify the upstream repo URL, paper URL, and project family.
3. Determine the intended outcome: smoke test, demo run, partial reproduction, or deeper reproduction.
4. Record expected datasets, checkpoints, and success criteria.
5. Separate known facts from assumptions and unresolved questions.
6. Point to the project manifest that should store the durable target metadata.

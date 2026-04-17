---
name: result-summarizer
description: Turn the current run's evidence, metrics, outputs, and decisions into a concise reproduction summary that is easy to resume later.
---

# Result Summarizer Skill

Use this skill when a run has enough evidence to summarize, even if it is only partially successful.

Checklist:
1. Read `.claude/repro/active-run.json`, `.claude/repro/status.md`, `.claude/repro/decisions.md`, and the active run findings.
2. Capture the target, environment, executed path, outcomes, and missing evidence.
3. Separate durable lessons from run-specific notes.
4. State clearly whether the result is succeeded, partial, blocked, or failed.
5. End with the most useful next step for the next session.

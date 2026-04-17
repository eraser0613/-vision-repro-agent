Read `E:\xiangmu\vision-repro-agent\.claude\repro\active-run.json`, `status.md`, and the active run directory first.

Use this command to normalize the outputs of a run.

Capture:
1. commands that were actually executed
2. output paths, checkpoints, logs, and visual artifacts
3. observed metrics and runtime notes
4. deviations from the original plan

Output:
- a concise run evidence summary
- the files that should be updated under `.claude/repro/runs/`
- any durable decisions that should be moved to `decisions.md`

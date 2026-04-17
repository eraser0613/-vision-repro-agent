Read `E:\xiangmu\vision-repro-agent\.claude\repro\active-run.json`, `registry.json`, and `environment.json` first.

Use this command to capture a new reproduction target.

Goals:
1. Identify the upstream repository, paper, or article.
2. Confirm the intended outcome: smoke test, demo run, partial repro, or deeper reproduction.
3. Confirm whether WSL remains the right primary shell target.
4. Record expected datasets, checkpoints, and success criteria.
5. Determine the project id that should be added under `.claude/repro/projects/`.

Output:
- a normalized project summary
- missing information that still blocks planning
- the exact state files that should be updated next

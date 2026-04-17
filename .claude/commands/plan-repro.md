Read `E:\xiangmu\vision-repro-agent\.claude\repro\active-run.json`, `status.md`, `environment.json`, and the active project manifest first.

Use this command to build a phased reproduction plan.

Produce:
1. the current target and assumptions
2. a staged plan covering environment, dependencies, data, build, execution, verification, and reporting
3. blockers and unknowns
4. the next three concrete actions

Prefer WSL unless the target repo clearly requires Docker or another path.
Keep the plan incremental and favor reversible validation before long or expensive runs.

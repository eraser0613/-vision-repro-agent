# Repro Decisions

Record durable decisions that affect reproducibility.

Use this file for choices such as:
- selected upstream commit or tag
- dataset substitution or sample-data fallback
- environment pinning decisions
- accepted metric deltas or approximation rules
- workarounds that should survive across sessions

When adding a new decision, include:
- what changed
- why it changed
- which project or run it affects
- whether the decision is temporary or durable

## 2026-04-16 - Select Scaffold-GS as active target
- What changed: Set `scaffold-gs` as the active reproduction target.
- Why it changed: The local checkout at `E:\xiangmu\Scaffold-GS` is available and the user provided a concrete dataset.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: durable

## 2026-04-16 - Pin the local upstream commit
- What changed: Record local Scaffold-GS checkout commit `59c833b56bbbf510f3f64d40f81721995caced66`.
- Why it changed: Repro work must anchor to a concrete upstream code state.
- Affects: project `scaffold-gs`
- Durability: durable

## 2026-04-16 - Use the provided COLMAP dataset as the first smoke-test input
- What changed: Record `E:\bag\0408\livo_5_0_colmap_sub100` as the initial dataset root.
- Why it changed: The user selected this dataset for the first deployment and validation pass.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: temporary until a different primary dataset is chosen

## 2026-04-16 - Keep WSL as the primary execution target
- What changed: Preserve `wsl` as the intended shell target.
- Why it changed: This repo defaults to WSL, and Scaffold-GS training scripts are Linux-oriented.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: durable unless environment constraints force another target

## 2026-04-16 - Start with a smoke-test scope
- What changed: Set the initial intended outcome to `smoke_test`.
- Why it changed: The immediate objective is automated environment deployment plus a 1-iteration validation, not a full reproduction.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: temporary until the run advances to a deeper outcome

## 2026-04-16 - Use the direct WSL executable path from this shell context
- What changed: Prefer `C:\Program Files\WSL\wsl.exe` over the WindowsApps `wsl.exe` alias for this reproduction workflow.
- Why it changed: The WindowsApps alias returned a permission error in the current shell context, while the direct executable path worked reliably.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: durable unless the shell launch context changes

## 2026-04-16 - Build Scaffold-GS CUDA extensions against env-local CUDA 11.6
- What changed: Installed `ninja` and `cudatoolkit-dev 11.6` into `/home/a/miniconda3/envs/scaffold_gs` and built `diff-gaussian-rasterization` and `simple-knn` with `CUDA_HOME=/home/a/miniconda3/envs/scaffold_gs`.
- Why it changed: The system CUDA 12.8 toolchain mismatched PyTorch 1.12.1 cu116 and prevented extension builds.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: durable for this machine while the project stays on PyTorch 1.12.1 cu116

## 2026-04-16 - Accept zero-normal fallback for the provided COLMAP PLY
- What changed: Allow `scene/dataset_readers.py` to load `points3D.ply` even when `nx`, `ny`, and `nz` are missing by substituting zero normals.
- Why it changed: The provided dataset's `points3D.ply` lacks normal fields, but Scaffold-GS only needs a valid point cloud structure for smoke validation.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: durable unless all future datasets are guaranteed to include normals

## 2026-04-16 - Replace scaling.prod(dim=1) to avoid RTX 4060 NVRTC failure
- What changed: Replaced `scaling.prod(dim=1)` in `train.py` with explicit multiplication of the three scaling columns.
- Why it changed: On this machine, PyTorch 1.12.1 cu116 fails GPU `prod(dim=1)` reductions on RTX 4060 (compute capability 8.9) with `nvrtc: error: invalid value for --gpu-architecture (-arch)`.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: durable until the PyTorch/CUDA stack is upgraded to a version that properly supports Ada GPUs

## 2026-04-16 - Use reduced end-to-end smoke settings on this machine
- What changed: The first successful end-to-end smoke validation used `--ratio 20 --resolution 8 --iterations 1 --test_iterations 1 --save_iterations 1`.
- Why it changed: These settings keep initialization and rendering small enough to validate the full `train.py` path without jumping directly to a full reproduction run.
- Affects: project `scaffold-gs`, run `2026-04-16-scaffold-gs-r01`
- Durability: temporary smoke-test policy until a higher-fidelity validation target is chosen

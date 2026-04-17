# Repro Status

## Current target
- Project: scaffold-gs
- Run: 2026-04-16-scaffold-gs-r01
- Phase: smoke-validation
- Status: in_progress
- Shell target: wsl

## Latest milestone
- Scaffold-GS remains the active reproduction target.
- Local checkout pinned at `E:\xiangmu\Scaffold-GS` commit `59c833b56bbbf510f3f64d40f81721995caced66`.
- Initial dataset remains `E:\bag\0408\livo_5_0_colmap_sub100`.
- The `scaffold_gs` environment is now functional at `/home/a/miniconda3/envs/scaffold_gs` with Python 3.7.13, PyTorch 1.12.1 cu116, `ninja`, `cudatoolkit-dev 11.6`, `einops`, `wandb`, `lpips`, `laspy`, `diff_gaussian_rasterization`, and `simple_knn` installed.
- Dataset parsing now succeeds on the provided COLMAP scene and reports `train_cameras=87`, `test_cameras=13`, and `cameras_extent=2.5127369165420532`.
- An end-to-end 1-iteration smoke run completed successfully with reduced smoke settings `--ratio 20 --resolution 8`.
- Smoke outputs were written to `E:\xiangmu\vision-repro-agent\.claude\repro\runs\2026-04-16-scaffold-gs-r01\scaffold_end_to_end_smoke_r20`.
- The smoke run completed training, rendering, and evaluation, producing test FPS and image-quality metrics.

## Next actions
1. Decide whether to keep the current local compatibility patches as the default smoke path for this machine.
2. Run a second smoke validation at a less-reduced setting (for example higher `--ratio` fidelity or lower image downscale) to map the stability boundary.
3. If full-fidelity reproduction is the goal, upgrade the PyTorch/CUDA runtime stack so RTX 4060 (compute capability 8.9) is supported without the local reduction workaround.

## Known machine-specific constraints
- PyTorch `1.12.1` cu116 on RTX 4060 (compute capability `8.9`) fails on CUDA JIT reduction for `tensor.prod(dim=1)` with `nvrtc: error: invalid value for --gpu-architecture (-arch)`.
- The provided `points3D.ply` lacks `nx/ny/nz` fields, so Scaffold-GS needs a zero-normal fallback when loading this dataset.
- The completed smoke run used reduced settings `--ratio 20 --resolution 8`; full-fidelity behavior is not yet validated.

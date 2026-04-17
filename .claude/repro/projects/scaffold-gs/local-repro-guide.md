# Scaffold-GS 本机复现手册

## 1. 目标与当前基线

- 上游仓库：`E:\xiangmu\Scaffold-GS`
- 固定提交：`59c833b56bbbf510f3f64d40f81721995caced66`
- 数据集：`E:\bag\0408\livo_5_0_colmap_sub100`
- 推荐执行环境：**WSL**
- 本机已验证 GPU：**NVIDIA GeForce RTX 4060 Laptop GPU**
- 当前已验证的最小闭环：
  - 数据集可解析
  - `diff-gaussian-rasterization` / `simple-knn` 可编译导入
  - `train.py` 可完成 1 iteration 训练
  - 可完成 render + evaluation

本机第一次稳定跑通的 smoke 参数：

```bash
--ratio 20 --resolution 8 --iterations 1 --test_iterations 1 --save_iterations 1
```

已验证输出目录：

- `E:\xiangmu\vision-repro-agent\.claude\repro\runs\2026-04-16-scaffold-gs-r01\scaffold_end_to_end_smoke_r20`

---

## 2. 必须先知道的结论

### 2.1 不要直接用系统 CUDA 12.8 编这两个扩展

本机系统 CUDA 是 12.8，但项目环境里的 PyTorch 是 `1.12.1 + cu116`。
如果直接用系统 `/usr/local/cuda`，下面两个扩展会编不过：

- `submodules/diff-gaussian-rasterization`
- `submodules/simple-knn`

正确做法是：

- 在 `scaffold_gs` 环境里安装 `cudatoolkit-dev 11.6`
- 编扩展时固定：

```bash
export CUDA_HOME=/home/a/miniconda3/envs/scaffold_gs
export PATH=$CUDA_HOME/bin:$PATH
```

### 2.2 RTX 4060 + PyTorch 1.12.1/cu116 有一个运行时坑

在这台机器上，PyTorch `1.12.1` cu116 对 Ada (`sm_89`) 的某些 CUDA JIT reduction 不兼容。
最小复现里，GPU 上执行：

```python
tensor.prod(dim=1)
```

会报：

```text
nvrtc: error: invalid value for --gpu-architecture (-arch)
```

因此本地代码里已做 workaround：

- `E:\xiangmu\Scaffold-GS\train.py`
- 将 `scaling.prod(dim=1)` 改成了三列显式相乘

### 2.3 你的数据集 `points3D.ply` 没有法向字段

当前数据集的 `points3D.ply` 没有：

- `nx`
- `ny`
- `nz`

因此本地代码里已做兼容：

- `E:\xiangmu\Scaffold-GS\scene\dataset_readers.py`
- 缺法向时回退为全零法向

---

## 3. 已知本地代码改动

### 3.1 `scene/dataset_readers.py`

当前保留的本机兼容逻辑：

- 读取 `points3D.ply` 时
- 如果没有 `nx/ny/nz`
- 使用 `np.zeros_like(positions)` 作为 normals

### 3.2 `train.py`

当前保留的本机兼容逻辑：

1. `lpips_fn` 改为惰性初始化，避免训练开始前先占用额外 GPU 显存
2. 将：

```python
scaling.prod(dim=1)
```

改为：

```python
(scaling[:, 0] * scaling[:, 1] * scaling[:, 2]).mean()
```

---

## 4. 一次性环境准备

在 WSL 内执行。推荐直接从 Windows 调：

```text
C:\Program Files\WSL\wsl.exe
```

不要依赖 WindowsApps 的 `wsl.exe` alias。

### 4.1 创建并激活环境

```bash
source /home/a/miniconda3/etc/profile.d/conda.sh
conda env create -f /mnt/e/xiangmu/Scaffold-GS/environment.yml -n scaffold_gs || true
conda activate scaffold_gs
```

> 说明：`environment.yml` 可能不会一次性完整成功，所以允许第一次失败后继续补装。

### 4.2 安装本机必需补充依赖

```bash
conda install -y -c conda-forge ninja cudatoolkit-dev=11.6
python -m pip install einops wandb lpips laspy jaxtyping opencv-python-headless
```

### 4.3 固定 CUDA 工具链到环境内 11.6

```bash
export CUDA_HOME=/home/a/miniconda3/envs/scaffold_gs
export PATH=$CUDA_HOME/bin:$PATH
export LD_LIBRARY_PATH=$CUDA_HOME/lib64:$CUDA_HOME/lib:${LD_LIBRARY_PATH:-}
export TORCH_CUDA_ARCH_LIST=8.6+PTX
export FORCE_CUDA=1
export MAX_JOBS=4
```

### 4.4 编译本地 CUDA 扩展

```bash
cd /mnt/e/xiangmu/Scaffold-GS/submodules/diff-gaussian-rasterization
python -m pip install -v .

cd /mnt/e/xiangmu/Scaffold-GS/submodules/simple-knn
python -m pip install -v .
```

### 4.5 快速导入检查

```bash
python - <<'PY'
import importlib
mods = [
    'einops',
    'wandb',
    'lpips',
    'laspy',
    'jaxtyping',
    'diff_gaussian_rasterization',
    'simple_knn',
]
for m in mods:
    importlib.import_module(m)
    print(m, 'ok')
PY
```

---

## 5. 推荐 smoke 路径

### 5.1 最稳的 end-to-end smoke 命令

```bash
cd /mnt/e/xiangmu/Scaffold-GS
python train.py \
  -s /mnt/e/bag/0408/livo_5_0_colmap_sub100 \
  -m /mnt/e/xiangmu/vision-repro-agent/.claude/repro/runs/2026-04-16-scaffold-gs-r01/scaffold_end_to_end_smoke_r20 \
  --eval \
  --iterations 1 \
  --test_iterations 1 \
  --save_iterations 1 \
  --gpu 0 \
  --port 6012 \
  --ratio 20 \
  --resolution 8
```

### 5.2 更轻的 train-only smoke

如果只想验证“能否起训 + 能否保存 point cloud”，可以用 train-only 脚本路径：

- `E:\xiangmu\vision-repro-agent\.claude\repro\runs\2026-04-16-scaffold-gs-r01\run_smoke_train_only.sh`

---

## 6. 这次已经验证通过的结果

end-to-end smoke 输出日志：

- `E:\xiangmu\vision-repro-agent\.claude\repro\runs\2026-04-16-scaffold-gs-r01\scaffold_end_to_end_smoke_r20\outputs.log`

关键指标：

- test L1: `0.30051756822145903`
- test PSNR: `8.979676613440882`
- train L1: `0.30028526782989506`
- train PSNR: `8.855349159240722`
- test FPS: `61.90535`
- final SSIM: `0.2442008`
- final PSNR: `8.9732695`
- final LPIPS: `0.7338047`

同时已验证：

- `train_cameras = 87`
- `test_cameras = 13`
- `cameras_extent = 2.5127369165420532`

---

## 7. 最容易踩的坑清单

### 坑 A：`environment.yml` 不够完整
会缺这些包：

- `jaxtyping`
- `opencv-python-headless`
- 有时还会缺 / 没完整装上：
  - `einops`
  - `wandb`
  - `lpips`
  - `laspy`

### 坑 B：不要把复杂命令直接拼进宿主 shell
如果从 Windows / Git Bash 外面直接拼一长串：

```bash
wsl.exe bash -lc "..."
```

很容易被路径转换、引号、PATH 展开搞坏。

**建议：**
- 先写 `.sh`
- 再从 WSL 里跑 `.sh`

### 坑 C：LPIPS 第一次评估会下载 VGG 权重
缓存位置：

- `/home/a/.cache/torch/hub/checkpoints/vgg16-397923af.pth`

体积大约：**528M**

### 坑 D：默认全量训练不适合作为第一步
第一步先用：

```bash
--ratio 20 --resolution 8 --iterations 1
```

先证明：
- 环境对
- 数据能读
- 扩展没问题
- train.py 整条链能走通

---

## 8. 目录与产物建议

### 8.1 上游代码目录
- `E:\xiangmu\Scaffold-GS`

### 8.2 数据集目录
- `E:\bag\0408\livo_5_0_colmap_sub100`

### 8.3 repro-agent 记录层
- 运行状态：`E:\xiangmu\vision-repro-agent\.claude\repro\active-run.json`
- 状态摘要：`E:\xiangmu\vision-repro-agent\.claude\repro\status.md`
- 决策记录：`E:\xiangmu\vision-repro-agent\.claude\repro\decisions.md`
- 本手册：`E:\xiangmu\vision-repro-agent\.claude\repro\projects\scaffold-gs\local-repro-guide.md`

### 8.4 已验证脚本
- train-only smoke：`E:\xiangmu\vision-repro-agent\.claude\repro\runs\2026-04-16-scaffold-gs-r01\run_smoke_train_only.sh`
- end-to-end smoke：`E:\xiangmu\vision-repro-agent\.claude\repro\runs\2026-04-16-scaffold-gs-r01\run_end_to_end_smoke.sh`

---

## 9. 下次推荐顺序

1. 进入 WSL
2. 激活 `scaffold_gs`
3. 固定 `CUDA_HOME=/home/a/miniconda3/envs/scaffold_gs`
4. 先做 import check
5. 跑 `run_smoke_train_only.sh`
6. 再跑 `run_end_to_end_smoke.sh`
7. 再决定要不要提高 fidelity / 跑更长训练

---

## 10. 如果下次要继续提升 fidelity

推荐顺序：

1. 保持本地补丁不变
2. 把 smoke 从 `--ratio 20 --resolution 8` 提到更高质量
3. 如果要追求真正 full reproduction，优先升级 PyTorch/CUDA 到对 Ada GPU 更友好的版本，再评估是否去掉 `prod()` workaround

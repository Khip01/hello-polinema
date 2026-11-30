# ONNX export

Convert a Laya checkpoint to ONNX for the TypeScript inference runtime. Run
this workflow once per checkpoint on the export machine, not on the laptop.

The first verified export produces six files in `model-ml/`:

| File | Size | Contents |
|---|---:|---|
| `encoder.onnx` | 2.6 MB | Encoder graph |
| `encoder.onnx.data` | 1.23 GB | External encoder weights |
| `head.onnx` | 233 KB | Decision-head graph |
| `head.onnx.data` | 60 MB | External head weights |
| `tokenizer.json` | 34 MB | mmBERT tokenizer |
| `rl_agent_config.json` | 472 B | Head and temperature configuration |

`torch.onnx.export` keeps the graph in `.onnx` files and stores the weights in
adjacent `.data` files. The total export is approximately 1.3 GB.

## Usage

Use Python 3.10 through 3.13 inside a project-local virtual environment and a
connection to `huggingface.co`.

```sh
cd tools/export-onnx
./setup.sh    # once: uv, Python 3.12, and the virtual environment
./run.sh      # each export: dependencies, export, quality gate, and lock file
```

`setup.sh` prepares the environment without `sudo`, without modifying shell
startup files, and without writing to the user home directory. The system
Python installation is not changed.

`run.sh` checks the virtual-environment Python version, installs CPU-only
PyTorch, installs `laya[onnx]`, runs the export, verifies the quality gate, and
writes `requirements.lock.txt`.

### Project-scoped environment

All temporary files stay in this folder so deleting it removes the complete
export environment.

| Component | Location | Controlled by |
|---|---|---|
| `uv` binary | `.local/bin/uv` | `UV_INSTALL_DIR` |
| uv-managed Python 3.12 | `.local/python/` | `UV_PYTHON_INSTALL_DIR` |
| uv cache | `.local/cache/` | `UV_CACHE_DIR` |
| pip cache | `.local/pip-cache/` | `PIP_CACHE_DIR` in `run.sh` |
| Hugging Face cache | `.local/hf/` | `HF_HOME` in `run.sh` |
| Virtual environment | `.venv/` | Created by `setup.sh` |

The `uv` installer uses `UV_NO_MODIFY_PATH=1`, so no shell configuration is
written and PATH is not changed. Without these scoped paths, pip and Hugging
Face can leave caches under the user home directory.

## Cleanup: `clear.sh`

```sh
./clear.sh          # interactive menu, or: ./clear.sh 1|2|3
```

The script has three levels, from light to complete cleanup. It asks for
confirmation before deleting anything.

| Level | Removes | Approximate size | Re-run setup | Re-run export |
|---|---|---:|---|---|
| 1 | `model-ml/`, `export.log` | ~1.3 GB | No | Yes, ~10 minutes |
| 2 | Level 1 plus Hugging Face, pip, and uv caches | ~2.5 GB | No | Yes, ~15-20 minutes |
| 3 | Level 2 plus `.venv`, uv, Python 3.12, and lock file | ~5 GB | Yes, `./setup.sh` | Yes, ~20-30 minutes |

Safety behavior:

- Refuses to run while `export_onnx.py` is active.
- Level 3 requires two confirmations, with `DELETE` as the final confirmation.
- Never touches files outside this folder.
- `requirements.lock.verified.txt` is preserved as the first-export archive.

Manual cleanup is possible with `rm -rf .local .venv`, but use `clear.sh` when
possible.

## Other scenarios

`run.sh` reuses an existing virtual environment. `PYTHON_BIN` is only used when
the script creates a new environment:

```sh
PYTHON_BIN=python3.12 ./run.sh
```

For another checkpoint:

```sh
MODEL_SUBFOLDER=typed-decisions OUT_DIR=model-td ./run.sh
```

For a local fine-tuned checkpoint, run `export_onnx.py` directly with
`--model-dir <checkpoint-directory>` instead of `--repo` and `--subfolder`.

## Quality gate

The export compares PyTorch and ONNX outputs and fails when the difference is
above `1e-4`. Verification runs at two sequence lengths, including a length
past `local_attention=128`, so sliding-window behavior is tested.

`run.sh` stops unless the export log contains both `verify ok` and `within
1e-4`. Do not use an export that fails this gate.

## Pinned versions

| Package | Version | Reason |
|---|---|---|
| `laya[onnx]` | `0.3.26` | Matches the `vendor/laya` submodule tag `v0.3.26` |
| `torch` | `2.14.0` | Matches the explicit version used by the official Laya export workflow |

Other dependencies follow the Laya requirements. After a successful export,
`requirements.lock.txt` records the exact versions that worked for
reproducibility.

The first verified export is archived in `requirements.lock.verified.txt` and
records `transformers 5.19.0`, `onnxruntime 1.31.0`, `torch 2.14.0+cpu`,
`laya 0.3.26`, and their dependencies.

### Export versus consumption runtime

The Python export uses `onnxruntime` 1.31.0. The TypeScript consumer uses
`onnxruntime-node` 1.30.0. This difference is safe because ONNX compatibility is
maintained at the opset level. The exported graph uses opset 18, supported by
both runtimes. The Python Laya package and TypeScript Laya runtime must remain
on the same `v0.3.26` tag.

## Why CPU-only PyTorch

The export does not use a GPU. It does not call `.cuda()`, `.to("cuda")`, or
select a GPU device. Verification explicitly uses `CPUExecutionProvider`.

The CPU path also matches the laptop's ONNX execution path and avoids CUDA
flash-attention tracing issues in ModernBERT. CPU-only PyTorch is smaller and
does not download NVIDIA packages that the export never uses.

| Concern | Result |
|---|---|
| Runtime computation | No difference, because the code uses CPU |
| Training time | Not relevant; training runs on Kaggle 2x T4 |
| Export time | CPU tracing and file writing are the intended path |

Use `--index-url`, not `--extra-index-url`, for CPU PyTorch. An extra index can
make pip choose a newer CUDA build from PyPI.

## Resource estimate

| Component | Approximate size |
|---|---:|
| `.local/` | 150 MB |
| Virtual environment and dependencies | 2 GB |
| pip cache | 1 GB temporary |
| Hugging Face cache | 700 MB |
| Exported model | 1.3 GB |
| Total | 5 GB |

All values remain inside this folder. After export, `./clear.sh 2` removes
caches and the exported model while keeping the virtual environment.

## After export

Copy the result to the local `model/` directory used by the runlaya repository.
The directory is gitignored and must not be committed:

```sh
# From the local runtime repository root:
mkdir -p model
rsync -avP \
  <export-user>@<export-host>:/path/to/export/model-ml/ \
  model/
```

The first export passed the quality gate and the repeated export was byte-for-
byte identical. Keep the exact environment recorded in
`requirements.lock.verified.txt`.

## Dependencies

There are two Laya distributions that must not be confused:

| | `vendor/laya` submodule | Python `laya` package |
|---|---|---|
| Contents | `laya-ts/` TypeScript runtime | `laya/` Python package |
| Used by | Runtime repository | This export folder |
| Acquisition | Git submodule | `pip install` |
| Function | ONNX inference | Model export |

This folder uses:

| Source | Imported content |
|---|---|
| PyPI | `laya[onnx]==0.3.26`, including `laya.common.build_model` |
| PyPI | CPU-only `torch==2.14.0` and export dependencies |
| Hugging Face | `convaiinnovations/laya`, multilingual subfolder |
| This repository | `export_onnx.py` and shell wrappers |

The export folder does not need the `vendor/laya` submodule. A sparse checkout
of this folder is sufficient for the export workflow.

## Script provenance

`export_onnx.py` is copied from `NandhaKishorM/laya` tag `v0.3.26`, file
`laya-ts/scripts/export_onnx.py`. It is kept here so the export machine can
check out only this folder. Compare it with the upstream script whenever the
submodule is updated.

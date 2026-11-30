#!/bin/sh
# Export a Laya checkpoint to ONNX for the TypeScript runtime.
# Run once per checkpoint.
#
#   ./run.sh
#
# Result: model-ml/ contains encoder.onnx, head.onnx, tokenizer.json, and rl_agent_config.json.
# Requires Python 3.10-3.13 in a virtual environment and a connection to huggingface.co.
#
# If the system Python is outside that range, create the virtual environment
# with another version through uv:
#
#   uv python install 3.12
#   uv venv --python 3.12 .venv
#   ./run.sh
#
# PYTHON_BIN is only used when creating a new virtual environment. If .venv
# already exists, run.sh reuses it as-is.
set -eu

cd "$(dirname "$0")"

MODEL_SUBFOLDER="${MODEL_SUBFOLDER:-multilingual}"
OUT_DIR="${OUT_DIR:-model-ml}"
TORCH_VERSION="${TORCH_VERSION:-2.14.0}"
TORCH_INDEX="${TORCH_INDEX:-https://download.pytorch.org/whl/cpu}"
PY_BIN="${PYTHON_BIN:-python3}"

# Keep all caches inside this folder so deleting the folder removes everything.
# Without these variables, pip and Hugging Face write to user-home caches.
LOCAL="$PWD/.local"
mkdir -p "$LOCAL/pip-cache" "$LOCAL/hf"
export PIP_CACHE_DIR="$LOCAL/pip-cache"
export HF_HOME="$LOCAL/hf"
export UV_CACHE_DIR="${UV_CACHE_DIR:-$LOCAL/cache}"

echo "==> Preparing .venv virtual environment"
if [ -d .venv ] && [ ! -x .venv/bin/python ]; then
  echo "ERROR: .venv exists but is not a valid virtual environment." >&2
  echo "       Remove .venv and run the setup again." >&2
  exit 1
fi
if [ ! -d .venv ]; then
  if ! command -v "$PY_BIN" >/dev/null 2>&1; then
    echo "ERROR: '$PY_BIN' was not found." >&2
    echo "       Install it or set PYTHON_BIN to Python 3.10-3.13." >&2
    echo "       For system Python 3.14, create the venv with uv as described in README.md." >&2
    exit 1
  fi
  "$PY_BIN" -m venv .venv
fi
# shellcheck disable=SC1091
# Do not source .venv/bin/activate. uv-generated activation scripts inspect
# shell-specific variables that are unavailable in dash with set -u enabled.
# Point to the virtual-environment Python explicitly instead.
PY="$PWD/.venv/bin/python"
export PATH="$PWD/.venv/bin:$PATH"

echo "==> Checking Python inside the virtual environment"
PYVER="$("$PY" -c 'import sys; print("%d.%d" % sys.version_info[:2])')"
case "$PYVER" in
  3.10|3.11|3.12|3.13) echo "    python $PYVER, ok" ;;
  *)
    echo "ERROR: Python 3.10-3.13 is required; the virtual environment contains $PYVER." >&2
    echo "       The system Python $("$PY_BIN" --version 2>/dev/null || echo '?') is ignored; the venv is authoritative." >&2
    echo "       Recreate it with uv: uv venv --python 3.12 .venv (see README.md)." >&2
    exit 1
    ;;
esac

# uv-created environments do not include pip by default, so bootstrap it.
if ! "$PY" -m pip --version >/dev/null 2>&1; then
  echo "==> Installing pip in the virtual environment"
  "$PY" -m ensurepip --upgrade >/dev/null
fi
"$PY" -m pip install --upgrade pip >/dev/null

echo "==> Installing CPU-only torch $TORCH_VERSION"
# Use --index-url rather than --extra-index-url. An extra index can make pip
# choose a newer CUDA build from PyPI.
"$PY" -m pip install "torch==${TORCH_VERSION}" --index-url "$TORCH_INDEX"

echo "==> Installing laya[onnx] and its dependencies"
"$PY" -m pip install -r requirements.txt

echo "==> Exporting checkpoint '$MODEL_SUBFOLDER' to $OUT_DIR"
rm -rf "$OUT_DIR"
"$PY" export_onnx.py \
  --repo convaiinnovations/laya \
  --subfolder "$MODEL_SUBFOLDER" \
  --out-dir "$OUT_DIR" 2>&1 | tee export.log

echo "==> Checking the quality gate"
if ! grep -q "verify ok" export.log; then
  echo "ERROR: PyTorch versus ONNX verification did not report 'verify ok'." >&2
  echo "       Inspect export.log. Do not use this export." >&2
  exit 1
fi
if ! grep -q "within 1e-4" export.log; then
  echo "ERROR: verification tolerance did not match the expected value." >&2
  exit 1
fi
echo "    verify ok, difference is below 1e-4"

echo "==> Locking dependency versions"
"$PY" -m pip freeze > requirements.lock.txt
echo "    wrote requirements.lock.txt"

echo "==> Reporting export size"
du -sh "$OUT_DIR"
ls -la "$OUT_DIR"

cat <<EOF

DONE. Next step, copy the result to the runtime host:

  rsync -avP "$OUT_DIR/" <export-user>@<runtime-host>:/path/to/runtime-model/

See README.md in this folder for details, including the CPU-only PyTorch rationale.
EOF

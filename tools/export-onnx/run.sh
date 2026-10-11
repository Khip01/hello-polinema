#!/bin/sh
# Ekspor checkpoint Laya ke ONNX untuk laya-ts. Dijalankan sekali per checkpoint.
#
#   ./run.sh
#
# Hasil: model-ml/ berisi encoder.onnx, head.onnx, tokenizer.json, rl_agent_config.json
# Butuh Python 3.10-3.13 di dalam venv, dan koneksi ke huggingface.co
# (untuk mengunduh checkpoint).
#
# Kalau Python sistem di luar rentang itu (misalnya 3.14), buat venv dengan
# versi lain lewat uv dan run.sh akan memakainya:
#
#   uv python install 3.12
#   uv venv --python 3.12 .venv
#   ./run.sh
#
# PYTHON_BIN hanya dipakai untuk membuat venv baru. Kalau .venv sudah ada,
# run.sh memakai venv itu apa adanya.
set -eu

cd "$(dirname "$0")"

MODEL_SUBFOLDER="${MODEL_SUBFOLDER:-multilingual}"
OUT_DIR="${OUT_DIR:-model-ml}"
TORCH_VERSION="${TORCH_VERSION:-2.14.0}"
TORCH_INDEX="${TORCH_INDEX:-https://download.pytorch.org/whl/cpu}"
PY_BIN="${PYTHON_BIN:-python3}"

# Semua cache dipak ke dalam folder ini supaya hapus folder = bersih semua.
# Tanpa ini, pip menulis ke ~/.cache/pip dan Hugging Face ke ~/.cache/huggingface.
LOCAL="$PWD/.local"
mkdir -p "$LOCAL/pip-cache" "$LOCAL/hf"
export PIP_CACHE_DIR="$LOCAL/pip-cache"
export HF_HOME="$LOCAL/hf"
export UV_CACHE_DIR="${UV_CACHE_DIR:-$LOCAL/cache}"

echo "==> Menyiapkan venv .venv"
if [ -d .venv ] && [ ! -x .venv/bin/python ]; then
  echo "GAGAL: .venv ada tapi tidak berisi venv yang valid." >&2
  echo "       Hapus .venv, lalu jalankan ulang." >&2
  exit 1
fi
if [ ! -d .venv ]; then
  if ! command -v "$PY_BIN" >/dev/null 2>&1; then
    echo "GAGAL: '$PY_BIN' tidak ditemukan." >&2
    echo "       Pasang, atau arahkan PYTHON_BIN ke Python 3.10-3.13." >&2
    echo "       Skenario Python sistem 3.14: buat venv dengan uv, lihat README.md." >&2
    exit 1
  fi
  "$PY_BIN" -m venv .venv
fi
# shellcheck disable=SC1091
# Jangan souring .venv/bin/activate: activate buatan uv membaca $OSTYPE,
# variabel bash/zsh yang tidak ada di dash, dan set -u membuatnya fatal.
# Cukup tunjuk python venv secara eksplisit.
PY="$PWD/.venv/bin/python"
export PATH="$PWD/.venv/bin:$PATH"

echo "==> Memeriksa Python di dalam venv"
PYVER="$("$PY" -c 'import sys; print("%d.%d" % sys.version_info[:2])')"
case "$PYVER" in
  3.10|3.11|3.12|3.13) echo "    python $PYVER, ok" ;;
  *)
    echo "GAGAL: butuh Python 3.10-3.13, yang ada di venv $PYVER." >&2
    echo "       Python sistem $("$PY_BIN" --version 2>/dev/null || echo '?') tidak dipakai; venv-lah yang dituruti." >&2
    echo "       Buat ulang venv dengan uv: uv venv --python 3.12 .venv (lihat README.md)." >&2
    exit 1
    ;;
esac

# venv buatan uv tidak membawa pip (kebijakan default uv venv), jadi bootstrap.
if ! "$PY" -m pip --version >/dev/null 2>&1; then
  echo "==> Memasang pip di venv"
  "$PY" -m ensurepip --upgrade >/dev/null
fi
"$PY" -m pip install --upgrade pip >/dev/null

echo "==> Memasang torch CPU $TORCH_VERSION"
# --index-url, bukan --extra-index-url: dengan extra-index pip akan memilih
# torch CUDA 2.14.1 dari PyPI karena versinya lebih tinggi.
"$PY" -m pip install "torch==${TORCH_VERSION}" --index-url "$TORCH_INDEX"

echo "==> Memasang laya[onnx] dan dependensinya"
"$PY" -m pip install -r requirements.txt

echo "==> Ekspor checkpoint '$MODEL_SUBFOLDER' ke $OUT_DIR"
rm -rf "$OUT_DIR"
"$PY" export_onnx.py \
  --repo convaiinnovations/laya \
  --subfolder "$MODEL_SUBFOLDER" \
  --out-dir "$OUT_DIR" 2>&1 | tee export.log

echo "==> Memeriksa gerbang mutu"
if ! grep -q "verify ok" export.log; then
  echo "GAGAL: verifikasi torch vs ONNX tidak melaporkan 'verify ok'." >&2
  echo "       Lihat export.log. Jangan pakai hasil ekspor ini." >&2
  exit 1
fi
if ! grep -q "within 1e-4" export.log; then
  echo "GAGAL: toleransi verifikasi tidak sesuai harapan." >&2
  exit 1
fi
echo "    verify ok, selisih di bawah 1e-4"

echo "==> Mengunci versi"
"$PY" -m pip freeze > requirements.lock.txt
echo "    requirements.lock.txt ditulis"

echo "==> Ukuran hasil"
du -sh "$OUT_DIR"
ls -la "$OUT_DIR"

cat <<EOF

SELESAI. Langkah berikutnya, kirim hasil ke laptop:

  rsync -avP "$OUT_DIR/" <user>@<laptop>:"/path/to/runtime-model/"

Lihat README.md di folder ini untuk detail, termasuk alasan Torch CPU.
EOF

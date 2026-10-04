#!/bin/sh
# Ekspor checkpoint Laya ke ONNX untuk laya-ts. Dijalankan sekali per checkpoint.
#
#   ./run.sh
#
# Hasil: model-ml/ berisi encoder.onnx, head.onnx, tokenizer.json, rl_agent_config.json
# Butuh Python 3.10-3.13 dan koneksi ke huggingface.co (untuk mengunduh checkpoint).
set -eu

cd "$(dirname "$0")"

MODEL_SUBFOLDER="${MODEL_SUBFOLDER:-multilingual}"
OUT_DIR="${OUT_DIR:-model-ml}"
TORCH_VERSION="${TORCH_VERSION:-2.14.0}"
TORCH_INDEX="${TORCH_INDEX:-https://download.pytorch.org/whl/cpu}"

echo "==> Memeriksa Python"
PY="$(command -v python3 || true)"
if [ -z "$PY" ]; then
  echo "GAGAL: python3 tidak ditemukan." >&2
  exit 1
fi
PYVER="$("$PY" -c 'import sys; print("%d.%d" % sys.version_info[:2])')"
case "$PYVER" in
  3.10|3.11|3.12|3.13) echo "    python3 $PYVER, ok" ;;
  *)
    echo "GAGAL: butuh Python 3.10-3.13, yang ada $PYVER." >&2
    echo "       laya mensyaratkan >=3.10, torch 2.14.0 menyediakan wheel sampai 3.13." >&2
    exit 1
    ;;
esac

echo "==> Menyiapkan venv .venv"
if [ ! -d .venv ]; then
  "$PY" -m venv .venv
fi
# shellcheck disable=SC1091
. .venv/bin/activate
python -m pip install --upgrade pip >/dev/null

echo "==> Memasang torch CPU $TORCH_VERSION"
# --index-url, bukan --extra-index-url: dengan extra-index pip akan memilih
# torch CUDA 2.14.1 dari PyPI karena versinya lebih tinggi.
pip install "torch==${TORCH_VERSION}" --index-url "$TORCH_INDEX"

echo "==> Memasang laya[onnx] dan dependensinya"
pip install -r requirements.txt

echo "==> Ekspor checkpoint '$MODEL_SUBFOLDER' ke $OUT_DIR"
rm -rf "$OUT_DIR"
python export_onnx.py \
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
pip freeze > requirements.lock.txt
echo "    requirements.lock.txt ditulis"

echo "==> Ukuran hasil"
du -sh "$OUT_DIR"
ls -la "$OUT_DIR"

cat <<EOF

SELESAI. Langkah berikutnya, kirim hasil ke laptop:

  rsync -avP "$OUT_DIR/" <user>@<laptop>:/path/to/runtime-model/

Lihat README.md di folder ini untuk detail, termasuk alasan Torch CPU.
EOF

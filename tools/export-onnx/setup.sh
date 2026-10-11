#!/bin/sh
# Siapkan lingkungan ekspor ONNX, sepenuhnya di dalam folder ini.
#
#   ./setup.sh     # sekali, sebelum ./run.sh
#
# Semua tulisan masuk .local/ dan .venv/ di folder ini. Tidak menyentuh ~,
# tidak menulis shell rc, tidak butuh sudo. Hapus folder ini = bersih semua.
set -eu

cd "$(dirname "$0")"

PYTHON_VERSION="${PYTHON_VERSION:-3.12}"
LOCAL="$PWD/.local"

mkdir -p "$LOCAL/bin"

echo "==> Memeriksa uv"
if [ -x "$LOCAL/bin/uv" ]; then
  echo "    uv sudah ada di .local/bin"
else
  echo "    memasang uv ke .local/bin (tidak menyentuh ~, tidak mengubah PATH)"
  # UV_INSTALL_DIR: taruh binary di dalam proyek.
  # UV_NO_MODIFY_PATH: installer tidak menulis shell rc dan tidak mengubah PATH.
  curl -LsSf https://astral.sh/uv/install.sh \
    | UV_INSTALL_DIR="$LOCAL/bin" UV_NO_MODIFY_PATH=1 sh
fi
PATH="$LOCAL/bin:$PATH"
export PATH

echo "==> Memeriksa Python $PYTHON_VERSION milik uv"
export UV_PYTHON_INSTALL_DIR="$LOCAL/python"
export UV_CACHE_DIR="$LOCAL/cache"
if [ -d "$LOCAL/python" ] && [ -n "$(find "$LOCAL/python" -maxdepth 1 -mindepth 1 2>/dev/null)" ]; then
  echo "    sudah terpasang di .local/python"
else
  uv python install "$PYTHON_VERSION"
fi

echo "==> Menyiapkan venv .venv"
if [ -d .venv ] && [ ! -x .venv/bin/python ]; then
  echo "GAGAL: .venv ada tapi tidak berisi venv yang valid." >&2
  echo "       Hapus .venv, lalu jalankan ulang." >&2
  exit 1
fi
if [ ! -d .venv ]; then
  uv venv --python "$PYTHON_VERSION" .venv
else
  echo "    .venv sudah ada, dipakai apa adanya"
fi

PYVER="$(.venv/bin/python -c 'import sys; print("%d.%d" % sys.version_info[:2])')"
cat <<EOF

SELESAI. Lingkungan siap, semuanya di dalam folder ini:

  .local/bin/uv      uv binary
  .local/python/     Python $PYVER milik uv
  .local/cache/      cache uv
  .venv/             virtualenv Python $PYVER

Langkah berikutnya:

  ./run.sh

Membongkar semua ini: rm -rf .local .venv (atau hapus folder proyek).
EOF
